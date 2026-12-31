/* ==========================================================================
   NEON CHRONOS – Welt 9 (Paket 10): Langzeit-Abenteuer & Sammel-Spaß (#81–#90)
   100 % lokal, DE/EN, 0 Audiodateien, komplett im localStorage gespeichert.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function addStars(n) {
    NC.state.meta.challenges.stars = (NC.state.meta.challenges.stars || 0) + n;
    NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    if (NC.plus) NC.plus.renderShop();
  }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78"
    };
  }

  // ====================
  // REGISTRIERUNG WELT 9 (#81–#90)
  // ====================
  NC.ext.registerWorld([
    // #81 CHRONOS-GEWÄCHSHAUS
    {
      id: "chronos_garden",
      icon: "🌿",
      cat: "quest",
      world: 9,
      name: { de: "Chronos-Gewächshaus", en: "Chronos Greenhouse" },
      desc: {
        de: "Pflanze 6 kosmische Neon-Samen, die in Echtzeit wachsen, und ernte sie ins Herbarium!",
        en: "Plant 6 cosmic neon seeds that grow in real time and harvest them into your herbarium!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "CHRONOS GREENHOUSE · REAL-TIME PLANTS" : "CHRONOS-GEWÄCHSHAUS · ECHTZEIT-PFLANZEN"}</div>
            <span class="radar-badge" id="gd-herb">0 / 6</span>
          </div>
          <div class="shop-grid" id="gd-grid"></div>
        `;
      },
      update(root, ctx) {
        const grid = root.querySelector("#gd-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ plots: {}, harvested: {} });
        const seeds = [
          { id: "clover", icon: "🍀", sec: 120,    stars: 2, de: "Quanten-Klee",   en: "Quantum Clover" },
          { id: "lotus",  icon: "🪷", sec: 900,    stars: 3, de: "Licht-Lotos",    en: "Light Lotus" },
          { id: "orchid", icon: "🌸", sec: 3600,   stars: 5, de: "Plasma-Orchidee",en: "Plasma Orchid" },
          { id: "fern",   icon: "🌿", sec: 21600,  stars: 8, de: "Sternen-Farn",   en: "Star Fern" },
          { id: "lily",   icon: "🌷", sec: 86400,  stars: 12,de: "Mond-Lilie",     en: "Moon Lily" },
          { id: "bonsai", icon: "🌳", sec: 259200, stars: 20,de: "Äonen-Bonsai",   en: "Aeon Bonsai" }
        ];
        root.querySelector("#gd-herb").textContent = `${Object.keys(store.harvested).length} / ${seeds.length} 🌿`;
        const now = Date.now();
        grid.textContent = "";
        for (const s of seeds) {
          const plantedAt = store.plots[s.id];
          const doneCnt = store.harvested[s.id] || 0;
          const elapsed = plantedAt ? Math.floor((now - plantedAt) / 1000) : 0;
          const ready = plantedAt && elapsed >= s.sec;
          const pct = plantedAt ? Math.min(100, (elapsed / s.sec) * 100) : 0;

          const card = document.createElement("div");
          card.className = "shop-card" + (doneCnt ? " owned" : "");
          card.innerHTML = `
            <div class="mod-card-head">
              <div class="mod-card-title">${s.icon} ${isEn ? s.en : s.de}</div>
              <span class="mod-card-state">${doneCnt ? `★ ×${doneCnt}` : ctx.fmtDur(BigInt(s.sec))}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct.toFixed(1)}%"></div></div>
          `;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "capsule-btn" + (plantedAt && !ready ? " secondary" : "");
          if (!plantedAt) {
            btn.textContent = isEn ? "🌱 PLANT SEED" : "🌱 EINPFLANZEN";
            btn.addEventListener("click", () => { store.plots[s.id] = Date.now(); ctx.save(); this.update(root, ctx); });
          } else if (ready) {
            btn.textContent = isEn ? `★ HARVEST (+${s.stars} ★)` : `★ ERNTEN (+${s.stars} ★)`;
            btn.addEventListener("click", () => {
              delete store.plots[s.id];
              store.harvested[s.id] = (store.harvested[s.id] || 0) + 1;
              addStars(s.stars);
              if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 38 });
              ctx.toast({ icon: s.icon, kicker: "HERBARIUM", title: `${isEn ? s.en : s.de} (+${s.stars} ★)`, gold: true });
              this.update(root, ctx);
            });
          } else {
            btn.disabled = true;
            btn.textContent = `⏳ ${ctx.fmtDur(BigInt(Math.max(1, s.sec - elapsed)))}`;
          }
          card.appendChild(btn);
          grid.appendChild(card);
        }
      }
    },

    // #82 ZEIT-EXPEDITIONEN (SONDEN-MISSIONEN)
    {
      id: "time_expeditions",
      icon: "🛸",
      cat: "quest",
      world: 9,
      name: { de: "Zeit-Expeditionen", en: "Time Expeditions" },
      desc: {
        de: "Schicke Sonden auf Echtzeit-Flüge (10 Min. bis 24 Std.) und sammle Missions-Logbücher & Sterne.",
        en: "Send probes on real-time missions (10 min to 24h) and claim mission logs & stars."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "CHRONOS PROBE EXPEDITIONS" : "ZEIT-EXPEDITIONEN · SONDEN-MISSIONEN"}</div>
            <span class="radar-badge" id="ex-done">0</span>
          </div>
          <div class="ext-card-grid" id="ex-grid" style="margin-bottom:10px"></div>
          <div class="capsule-list" id="ex-logs"></div>
        `;
      },
      update(root, ctx) {
        const grid = root.querySelector("#ex-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ active: null, completed: 0, logs: [] });
        const missions = [
          { id: "lunar",  sec: 600,   stars: 3, de: "Mond-Krater-Scan (10 Min.)", en: "Lunar Crater Scan (10m)", logDe: "Staubprobe aus dem Meer der Ruhe gesichert.", logEn: "Dust sample secured from Sea of Tranquility." },
          { id: "mars",   sec: 3600,  stars: 6, de: "Mars-Orbit-Vermessung (1 Std.)", en: "Mars Orbit Survey (1h)", logDe: "Seltene Zeit-Signatur über Olympus Mons empfangen.", logEn: "Rare temporal signature detected over Olympus Mons." },
          { id: "saturn", sec: 21600, stars: 12,de: "Saturn-Ring-Passage (6 Std.)", en: "Saturn Ring Passage (6h)", logDe: "Kristall-Echos aus den Cassini-Ringen aufgezeichnet.", logEn: "Crystal echoes recorded from the Cassini division." },
          { id: "deep",   sec: 86400, stars: 25,de: "Tiefraum-Sprung (24 Std.)", en: "Deep Space Jump (24h)", logDe: "Interstellare Boje erfolgreich jenseits von Pluto platziert.", logEn: "Interstellar beacon deployed beyond Pluto." }
        ];
        root.querySelector("#ex-done").textContent = `${store.completed} ${isEn ? "missions" : "Missionen"}`;
        const now = Date.now();
        grid.textContent = "";

        for (const m of missions) {
          const isCur = store.active && store.active.id === m.id;
          const rem = isCur ? Math.max(0, Math.ceil((store.active.endAt - now) / 1000)) : 0;
          const card = document.createElement("div");
          card.className = "ext-card";
          card.innerHTML = `<div class="mod-card-title">🛸 ${isEn ? m.en : m.de}</div><div class="mod-card-desc">+${m.stars} ★</div>`;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "capsule-btn" + (isCur && rem > 0 ? " secondary" : "");
          if (isCur && rem === 0) {
            btn.textContent = isEn ? `★ CLAIM (+${m.stars} ★)` : `★ BERICHT HOLEN (+${m.stars} ★)`;
            btn.addEventListener("click", () => {
              store.active = null;
              store.completed++;
              store.logs.unshift({ ts: Date.now(), text: isEn ? m.logEn : m.logDe });
              if (store.logs.length > 10) store.logs.length = 10;
              addStars(m.stars);
              if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 40 });
              this.update(root, ctx);
            });
          } else if (isCur) {
            btn.disabled = true;
            btn.textContent = `⏳ ${ctx.fmtDur(BigInt(rem))}`;
          } else {
            btn.disabled = Boolean(store.active);
            btn.textContent = isEn ? "▶ LAUNCH PROBE" : "▶ SONDE STARTEN";
            btn.addEventListener("click", () => {
              store.active = { id: m.id, endAt: Date.now() + m.sec * 1000 };
              ctx.save();
              this.update(root, ctx);
            });
          }
          card.appendChild(btn);
          grid.appendChild(card);
        }

        const logs = root.querySelector("#ex-logs");
        logs.textContent = "";
        for (const l of store.logs.slice(0, 5)) {
          const row = document.createElement("div");
          row.className = "capsule-item";
          row.innerHTML = `<div class="capsule-main"><div class="capsule-note">📡 ${l.text}</div><div class="capsule-sub">${ctx.fmtDate(l.ts)}</div></div>`;
          logs.appendChild(row);
        }
      }
    },

    // #83 SEKUNDEN-BINGO (5×5-KARTE)
    {
      id: "digit_bingo",
      icon: "🎲",
      cat: "quest",
      world: 9,
      name: { de: "Sekunden-Bingo (5×5)", en: "Second Bingo (5×5)" },
      desc: {
        de: "Trifft die Endzahl (00–99) deines Zählers ein Feld, hake es ab – volle Reihe = +5 ★!",
        en: "When your counter's last 2 digits match a tile, mark it – complete a line for +5 ★!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE SECOND BINGO (LAST 2 DIGITS)" : "SEKUNDEN-BINGO (LETZTE 2 ZIFFERN DEINES ZÄHLERS)"}</div>
            <div class="controls-group">
              <span class="radar-badge" id="bg-cur">00</span>
              <button type="button" id="bg-new" class="capsule-btn secondary">${isEn ? "NEW CARD" : "NEUE KARTE"}</button>
            </div>
          </div>
          <div id="bg-grid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:340px;margin:0 auto 8px"></div>
          <div class="tg-feedback" id="bg-fb" style="text-align:center"></div>
        `;
        const store = ctx.getStore({ nums: [], marked: [], won: false });
        const makeCard = () => {
          const pool = Array.from({ length: 100 }, (_, i) => i);
          for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
          store.nums = pool.slice(0, 25);
          store.marked = new Array(25).fill(false);
          store.marked[12] = true; // Freifeld in der Mitte
          store.won = false;
          ctx.save();
        };
        if (store.nums.length !== 25) makeCard();
        root.querySelector("#bg-new").addEventListener("click", () => { makeCard(); this.update(root, ctx); });
      },
      update(root, ctx) {
        const grid = root.querySelector("#bg-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ nums: [], marked: [], won: false });
        const curTwo = Number(NC.state.count % 100n);
        root.querySelector("#bg-cur").textContent = String(curTwo).padStart(2, "0");

        const checkBingo = () => {
          const m = store.marked;
          for (let i = 0; i < 5; i++) {
            if ([0,1,2,3,4].every(k => m[i * 5 + k])) return true;
            if ([0,1,2,3,4].every(k => m[k * 5 + i])) return true;
          }
          if ([0,6,12,18,24].every(i => m[i]) || [4,8,12,16,20].every(i => m[i])) return true;
          return false;
        };

        grid.textContent = "";
        store.nums.forEach((num, idx) => {
          const isHit = num === curTwo;
          const isMarked = store.marked[idx];
          const b = document.createElement("button");
          b.type = "button";
          b.style.cssText = `height:46px;border-radius:9px;font-family:Consolas,monospace;font-size:15px;font-weight:900;cursor:pointer;border:1px solid ${isMarked ? "var(--gold)" : (isHit ? "var(--green)" : "var(--border)")};background:${isMarked ? "rgba(214,189,120,.25)" : (isHit ? "rgba(var(--green-rgb),.3)" : "rgba(0,0,0,.3)")};color:${isMarked ? "var(--gold)" : "var(--words)"}`;
          b.textContent = idx === 12 ? "★" : String(num).padStart(2, "0");
          b.addEventListener("click", () => {
            if (isMarked || num !== curTwo) return;
            store.marked[idx] = true;
            if (!store.won && checkBingo()) {
              store.won = true;
              addStars(5);
              if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 46 });
              root.querySelector("#bg-fb").textContent = "★ BINGO! (+5 ★)";
            }
            ctx.save();
            this.update(root, ctx);
          });
          grid.appendChild(b);
        });
        if (store.won) root.querySelector("#bg-fb").textContent = "★ BINGO! (+5 ★)";
      }
    },

    // #84 TAGES-TRESOR (MASTERMIND-CODE)
    {
      id: "daily_vault",
      icon: "🗝",
      cat: "quest",
      world: 9,
      name: { de: "Tages-Tresor (Code)", en: "Daily Code Vault" },
      desc: {
        de: "Jeden Tag ein neuer 4-stelliger Geheimcode (Mastermind-Logik) für +6 ★ Chronos-Sterne!",
        en: "A fresh daily 4-digit secret code (Mastermind logic) worth +6 ★ Chronos Stars!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const today = NC.formatters.getLocalDateKey();
        const store = ctx.getStore({ day: today, tries: [], solved: false });
        if (store.day !== today) { store.day = today; store.tries = []; store.solved = false; ctx.save(); }

        // Deterministischer Tagescode aus Datum
        let seed = Number(today.replace(/-/g, "")) * 2654435761 >>> 0;
        const secret = [];
        for (let i = 0; i < 4; i++) { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; secret.push((seed >>> 24) % 10); }

        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? `DAILY 4-DIGIT VAULT (${today})` : `TAGES-TRESOR · 4-STELLIGER CODE (${today})`}</div>
            <span class="radar-badge" id="dv-st">${store.solved ? "★ OFFEN" : `${store.tries.length}/8`}</span>
          </div>
          <form class="capsule-form" id="dv-form">
            <input type="text" id="dv-in" class="capsule-input" maxlength="4" inputmode="numeric" placeholder="${isEn ? "4 digits (e.g. 4829) …" : "4 Ziffern (z. B. 4829) …"}" ${store.solved ? "disabled" : ""}>
            <button type="submit" class="capsule-btn" ${store.solved ? "disabled" : ""}>${isEn ? "TEST CODE" : "PRÜFEN"}</button>
          </form>
          <div class="capsule-list" id="dv-list"></div>
        `;
        const render = () => {
          const list = root.querySelector("#dv-list");
          list.textContent = "";
          root.querySelector("#dv-st").textContent = store.solved ? "★ OFFEN" : `${store.tries.length} / 8`;
          for (const t of store.tries) {
            const row = document.createElement("div");
            row.className = "capsule-item";
            row.innerHTML = `<div class="capsule-main"><div class="capsule-note" style="font-family:Consolas,monospace;letter-spacing:4px">${t.guess}</div><div class="capsule-sub">● ${isEn ? "Exact" : "Exakt"}: <strong>${t.exact}</strong> · ○ ${isEn ? "Misplaced" : "Vorhanden"}: <strong>${t.near}</strong></div></div>`;
            list.appendChild(row);
          }
        };
        root.querySelector("#dv-form").addEventListener("submit", (e) => {
          e.preventDefault();
          if (store.solved || store.tries.length >= 8) return;
          const g = root.querySelector("#dv-in").value.replace(/\D/g, "");
          if (g.length !== 4) return;
          const gArr = g.split("").map(Number), sCopy = secret.slice();
          let exact = 0, near = 0;
          for (let i = 0; i < 4; i++) if (gArr[i] === sCopy[i]) { exact++; gArr[i] = -1; sCopy[i] = -2; }
          for (let i = 0; i < 4; i++) {
            if (gArr[i] >= 0) {
              const j = sCopy.indexOf(gArr[i]);
              if (j >= 0) { near++; sCopy[j] = -2; }
            }
          }
          store.tries.unshift({ guess: g, exact, near });
          if (exact === 4) {
            store.solved = true;
            addStars(6);
            if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 46 });
            ctx.toast({ icon: "🗝", kicker: "TAGES-TRESOR", title: isEn ? "Code cracked! (+6 ★)" : "Code geknackt! (+6 ★)", gold: true });
            root.querySelector("#dv-in").disabled = true;
          }
          root.querySelector("#dv-in").value = "";
          ctx.save();
          render();
        });
        render();
      }
    },

    // #85 EPOCHEN-SAMMELMARKEN
    {
      id: "epoch_stamps",
      icon: "📮",
      cat: "quest",
      world: 9,
      name: { de: "Epochen-Briefmarken", en: "Epoch Stamp Album" },
      desc: {
        de: "Sammle Briefmarken für jede erreichte Zehnerpotenz (10²–10⁹) & alle besuchten Wochentage.",
        en: "Collect postage stamps for every power of 10 reached (10²–10⁹) & every weekday visited."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "EPOCH STAMP COLLECTION" : "EPOCHEN-SAMMELMARKEN-ALBUM"}</div></div>
          <div class="ranks-grid" id="es-grid"></div>
        `;
      },
      update(root, ctx) {
        const g = root.querySelector("#es-grid");
        if (!g) return;
        const isEn = ctx.lang() === "en";
        const c = NC.state.count;
        const wd = NC.state.meta.stats.weekdayVisits || [0,0,0,0,0,0,0];
        const stamps = [
          { sym: "10²", n: "100 s",    ok: c >= 100n },
          { sym: "10³", n: "1.000 s",  ok: c >= 1000n },
          { sym: "10⁴", n: "10k s",    ok: c >= 10000n },
          { sym: "10⁵", n: "100k s",   ok: c >= 100000n },
          { sym: "10⁶", n: "1 Mio. s", ok: c >= 1000000n },
          { sym: "10⁷", n: "10 Mio. s",ok: c >= 10000000n },
          { sym: "10⁸", n: "100 Mio.", ok: c >= 100000000n },
          { sym: "10⁹", n: "1 Mrd. s", ok: c >= 1000000000n },
          { sym: "☀",   n: isEn ? "All 7 Weekdays" : "Alle 7 Wochentage", ok: wd.every(v => v > 0) },
          { sym: "★",   n: isEn ? "50+ Stars" : "50+ Sterne", ok: (NC.state.meta.challenges.stars || 0) >= 50 }
        ];
        g.textContent = "";
        for (const s of stamps) {
          const card = document.createElement("div");
          card.className = "rank-card" + (s.ok ? " unlocked" : "");
          card.style.borderStyle = "dashed";
          card.innerHTML = `<div class="rank-sym">${s.ok ? s.sym : "?"}</div><div class="rank-name">${s.n}</div><div class="rank-req">${s.ok ? "★" : "🔒"}</div>`;
          g.appendChild(card);
        }
      }
    },

    // #86 STERNBILD-BAUKASTEN
    {
      id: "star_constellations",
      icon: "✨",
      cat: "quest",
      world: 9,
      name: { de: "Sternbild-Baukasten", en: "Constellation Maker" },
      desc: {
        de: "Klicke auf die Nachthimmel-Karte, zeichne dein eigenes benanntes Sternbild & speichere es!",
        en: "Click the night-sky map to draw, connect & save your own named neon constellation!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ name: "Chronos Major", pts: [[160,120],[260,90],[360,130],[470,85],[540,150]] });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "PERSONAL NEON CONSTELLATION MAP" : "DEIN PERSÖNLICHER STERNBILD-BAUKASTEN"}</div>
            <button type="button" id="st-clear" class="capsule-btn secondary">${isEn ? "CLEAR SKY" : "HIMMEL LEEREN"}</button>
          </div>
          <div class="capsule-form">
            <input type="text" id="st-name" class="capsule-input" maxlength="40" value="${store.name}" placeholder="${isEn ? "Constellation name …" : "Name deines Sternbilds …"}">
          </div>
          <div class="cosmic-canvas-wrap">
            <canvas id="st-cv" width="720" height="240" style="display:block;width:100%;height:auto;cursor:crosshair"></canvas>
          </div>
        `;
        const cv = root.querySelector("#st-cv");
        const draw = () => {
          const c = cv.getContext("2d"), pal = getPalette();
          c.fillStyle = "#02080a"; c.fillRect(0, 0, cv.width, cv.height);
          for (let i = 0; i < 45; i++) {
            c.fillStyle = "rgba(255,255,255,0.22)";
            c.fillRect((i * 173) % cv.width, (i * 97) % cv.height, 1.5, 1.5);
          }
          if (store.pts.length > 1) {
            c.strokeStyle = pal.cyan; c.globalAlpha = 0.65; c.lineWidth = 1.6;
            c.beginPath();
            store.pts.forEach(([x, y], i) => { if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
            c.stroke();
            c.globalAlpha = 1;
          }
          store.pts.forEach(([x, y]) => {
            c.fillStyle = pal.gold;
            c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill();
            c.strokeStyle = pal.green; c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.stroke();
          });
          c.fillStyle = pal.gold; c.font = "800 13px Consolas, monospace";
          c.fillText(`✦ ${store.name}`, 14, 24);
        };
        cv.addEventListener("click", (e) => {
          const r = cv.getBoundingClientRect();
          const x = Math.round(((e.clientX - r.left) / r.width) * cv.width);
          const y = Math.round(((e.clientY - r.top) / r.height) * cv.height);
          store.pts.push([x, y]);
          if (store.pts.length > 24) store.pts.shift();
          ctx.save(); draw();
        });
        root.querySelector("#st-name").addEventListener("input", (e) => { store.name = e.target.value; ctx.save(); draw(); });
        root.querySelector("#st-clear").addEventListener("click", () => { store.pts = []; ctx.save(); draw(); });
        draw();
      }
    },

    // #87 ZEIT-ARCHÄOLOGIE (AUSGRABUNG)
    {
      id: "time_archaeology",
      icon: "⛏",
      cat: "quest",
      world: 9,
      name: { de: "Zeit-Archäologie", en: "Time Archaeology" },
      desc: {
        de: "Decke auf einer 6×6-Karte verborgene antike Zeit-Artefakte mit deinen Sekunden-Scans auf!",
        en: "Uncover hidden ancient time artifacts across a 6×6 dig grid using earned time scans!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ dug: [], relics: [3, 10, 15, 22, 29, 34], found: 0 });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "TIME ARCHAEOLOGY · 6×6 DIG SITE" : "ZEIT-ARCHÄOLOGIE · 6×6-AUSGRABUNG"}</div>
            <div class="controls-group">
              <span class="radar-badge" id="ar-info">0 / 6</span>
              <button type="button" id="ar-new" class="capsule-btn secondary">${isEn ? "NEW SITE" : "NEUES FELD"}</button>
            </div>
          </div>
          <div id="ar-grid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;max-width:320px;margin:0 auto"></div>
        `;
        const render = () => {
          const g = root.querySelector("#ar-grid");
          g.textContent = "";
          root.querySelector("#ar-info").textContent = `🏺 ${store.found} / 6`;
          for (let i = 0; i < 36; i++) {
            const isDug = store.dug.includes(i);
            const isRelic = store.relics.includes(i);
            const b = document.createElement("button");
            b.type = "button";
            b.style.cssText = `height:44px;border-radius:8px;font-size:17px;cursor:pointer;border:1px solid ${isDug && isRelic ? "var(--gold)" : "var(--border)"};background:${isDug ? (isRelic ? "rgba(214,189,120,.25)" : "rgba(0,0,0,.15)") : "linear-gradient(145deg,var(--card-grad-1),var(--card-grad-2))"}`;
            b.textContent = isDug ? (isRelic ? "🏺" : "·") : "⛏";
            b.addEventListener("click", () => {
              if (isDug) return;
              store.dug.push(i);
              if (isRelic) {
                store.found++;
                addStars(2);
                if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 26 });
              }
              ctx.save();
              render();
            });
            g.appendChild(b);
          }
        };
        root.querySelector("#ar-new").addEventListener("click", () => {
          const set = new Set();
          while (set.size < 6) set.add(Math.floor(Math.random() * 36));
          store.dug = []; store.relics = [...set]; store.found = 0;
          ctx.save(); render();
        });
        render();
      }
    },

    // #88 WETTER- & ATMOSPHÄREN-KALENDER
    {
      id: "weather_diary",
      icon: "⛅",
      cat: "quest",
      world: 9,
      name: { de: "Wetter-Tagebuch", en: "Weather Mood Log" },
      desc: {
        de: "1-Klick-Wetter-Symbol für jeden Tag inkl. 14-Tage-Rückblick im localStorage.",
        en: "1-click daily weather icon log with a persistent 14-day visual history."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ days: {} });
        const icons = [
          { id: "sun",   i: "☀", t: isEn ? "Sunny" : "Sonnig" },
          { id: "cloud", i: "⛅", t: isEn ? "Cloudy" : "Wolkig" },
          { id: "rain",  i: "🌧", t: isEn ? "Rain" : "Regen" },
          { id: "storm", i: "⛈", t: isEn ? "Storm" : "Sturm" },
          { id: "snow",  i: "❄", t: isEn ? "Snow" : "Schnee" },
          { id: "stars", i: "🌌", t: isEn ? "Clear Night" : "Sternenklar" }
        ];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DAILY WEATHER & ATMOSPHERE LOG" : "WETTER- & ATMOSPHÄREN-TAGEBUCH"}</div></div>
          <div class="mood-row" id="wd-pick"></div>
          <div class="ranks-grid" id="wd-hist" style="grid-template-columns:repeat(7,1fr)"></div>
        `;
        const today = NC.formatters.getLocalDateKey();
        const render = () => {
          const pick = root.querySelector("#wd-pick");
          pick.textContent = "";
          for (const ic of icons) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "mood-btn" + (store.days[today] === ic.i ? " active" : "");
            b.textContent = `${ic.i} ${ic.t}`;
            b.addEventListener("click", () => { store.days[today] = ic.i; ctx.save(); render(); });
            pick.appendChild(b);
          }
          const hist = root.querySelector("#wd-hist");
          hist.textContent = "";
          const base = new Date(); base.setHours(12, 0, 0, 0);
          for (let i = 13; i >= 0; i--) {
            const d = new Date(base.getTime() - i * 86400000);
            const k = NC.formatters.getLocalDateKey(d);
            const sym = store.days[k] || "·";
            const cell = document.createElement("div");
            cell.className = "rank-card" + (store.days[k] ? " unlocked" : "");
            cell.innerHTML = `<div class="rank-sym">${sym}</div><div class="rank-req">${k.slice(5)}</div>`;
            hist.appendChild(cell);
          }
        };
        render();
      }
    },

    // #89 TITEL- & RANG-SCHMIEDE
    {
      id: "title_forge",
      icon: "👑",
      cat: "quest",
      world: 9,
      name: { de: "Titel-Schmiede", en: "Custom Title Forge" },
      desc: {
        de: "Kombiniere Präfixe & Suffixe (z. B. „Äonen-Schrauber“) zu deinem eigenen Chronos-Titel!",
        en: "Combine cosmic prefixes & suffixes into your own forged personal Chronos title!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ pre: "Quanten", suf: "Schrauber", active: false });
        const pres = ["Quanten", "Äonen", "Neon", "Sternen", "Chrono", "Plasma", "Kosmos", "Zeit"];
        const sufs = isEn
          ? ["Keeper", "Builder", "Navigator", "Architect", "Collector", "Explorer", "Master", "Pilot"]
          : ["Wächter", "Schrauber", "Navigator", "Architekt", "Sammler", "Forscher", "Meister", "Pilot"];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PERSONAL CHRONOS TITLE FORGE" : "PERSÖNLICHE TITEL- & RANG-SCHMIEDE"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "YOUR FORGED TITLE" : "DEIN GESCHMIEDETER TITEL"}</div>
            <div class="yc-big" id="tf-out" style="font-size:clamp(20px,3vw,30px)">–</div>
          </div>
          <div class="drawer-row" style="justify-content:flex-start">
            <select id="tf-pre" class="field-input" style="max-width:160px">${pres.map(p => `<option value="${p}" ${p === store.pre ? "selected" : ""}>${p}</option>`).join("")}</select>
            <select id="tf-suf" class="field-input" style="max-width:160px">${sufs.map(s => `<option value="${s}" ${s === store.suf ? "selected" : ""}>${s}</option>`).join("")}</select>
            <button type="button" id="tf-rand" class="capsule-btn secondary">🎲 ${isEn ? "RANDOM" : "ZUFALL"}</button>
          </div>
        `;
        const render = () => {
          store.pre = root.querySelector("#tf-pre").value;
          store.suf = root.querySelector("#tf-suf").value;
          root.querySelector("#tf-out").textContent = `♛ ${store.pre}-${store.suf}`;
          ctx.save();
        };
        root.querySelector("#tf-pre").addEventListener("change", render);
        root.querySelector("#tf-suf").addEventListener("change", render);
        root.querySelector("#tf-rand").addEventListener("click", () => {
          root.querySelector("#tf-pre").value = pres[Math.floor(Math.random() * pres.length)];
          root.querySelector("#tf-suf").value = sufs[Math.floor(Math.random() * sufs.length)];
          render();
        });
        render();
      }
    },

    // #90 MEILENSTEIN-GEDENKSTEINE (GRAVUR)
    {
      id: "milestone_plaques",
      icon: "🪨",
      cat: "quest",
      world: 9,
      name: { de: "Meilenstein-Gedenksteine", en: "Milestone Plaques" },
      desc: {
        de: "Graviere zu jedem erreichten Meilenstein dauerhaft eine persönliche Widmung ein.",
        en: "Engrave a lasting personal dedication onto every milestone you have reached."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "ENGRAVED MILESTONE PLAQUES" : "MEILENSTEIN-GEDENKSTEINE · DEINE GRAVUREN"}</div></div><div class="capsule-list" id="mpq-list"></div>`;
      },
      update(root, ctx) {
        const list = root.querySelector("#mpq-list");
        if (!list) return;
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ notes: {} });
        const reached = NC.config.MILESTONES.filter(m => NC.state.count >= m.target);
        list.textContent = "";
        if (!reached.length) {
          list.innerHTML = `<div class="capsule-empty">${isEn ? "Reach your first milestone (100 s) to engrave a plaque!" : "Erreiche deinen ersten Meilenstein (100 s), um eine Widmung zu gravieren!"}</div>`;
          return;
        }
        for (const m of reached.slice().reverse()) {
          const key = m.target.toString();
          const curNote = store.notes[key] || "";
          const row = document.createElement("div");
          row.className = "capsule-item sealed";
          const main = document.createElement("div");
          main.className = "capsule-main";
          main.innerHTML = `<div class="capsule-note">★ ${NC.features.getMilestoneLabel(m)} (${ctx.fmtNum(m.target)} s)</div><div class="capsule-sub">${curNote || (isEn ? "No engraving yet …" : "Noch keine Gravur …")}</div>`;
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "slot-mini-btn gold";
          btn.textContent = "✎";
          btn.addEventListener("click", () => {
            const val = prompt(isEn ? `Engraving for ${NC.features.getMilestoneLabel(m)}:` : `Widmung für ${NC.features.getMilestoneLabel(m)}:`, curNote);
            if (val === null) return;
            store.notes[key] = val.trim().slice(0, 120);
            ctx.save();
            this.update(root, ctx);
          });
          row.append(main, btn);
          list.appendChild(row);
        }
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
