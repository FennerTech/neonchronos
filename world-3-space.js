/* ==========================================================================
   NEON CHRONOS – Welt 3 (Paket 4): Raum, Physik & Astronomie (#21–#30)
   100 % lokal, zweisprachig DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78",
      muted: cs.getPropertyValue("--muted").trim() || "#779487",
      words: cs.getPropertyValue("--words").trim() || "#b1f8d4"
    };
  }

  function formatHM(hoursFloat) {
    const h = ((hoursFloat % 24) + 24) % 24;
    const hh = Math.floor(h);
    const mm = Math.floor((h - hh) * 60);
    return `${pad2(hh)}:${pad2(mm)}`;
  }

  // ====================
  // REGISTRIERUNG WELT 3 (#21–#30)
  // ====================
  NC.ext.registerWorld([
    // #21 LICHTLAUFZEIT-RADAR
    {
      id: "light_radar",
      icon: "🔦",
      cat: "space",
      world: 3,
      name: { de: "Lichtlaufzeit-Radar", en: "Light-Travel Radar" },
      desc: {
        de: "Wie weit ein bei Sekunde 0 ausgesendeter Lichtstrahl heute im All gereist wäre.",
        en: "How far a beam of light sent at second 0 has traveled through space by now."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PHOTON TRAVEL RADAR (299,792 km/s)" : "LICHTLAUFZEIT-RADAR (299.792 km/s)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight">
              <div class="yc-kicker">${isEn ? "DISTANCE TRAVELED (KM)" : "ZURÜCKGELEGTE STRECKE (KM)"}</div>
              <div class="yc-big" id="lr-km" style="font-size:clamp(18px,2.8vw,28px)">0</div>
            </div>
            <div class="yc-card">
              <div class="yc-kicker">${isEn ? "ASTRONOMICAL UNITS (AU)" : "ASTRONOMISCHE EINHEITEN (AE)"}</div>
              <div class="yc-big" id="lr-au" style="font-size:clamp(18px,2.8vw,28px)">0</div>
            </div>
          </div>
          <div class="milestones-grid" id="lr-stops"></div>
        `;
      },
      update(root, ctx) {
        const kmEl = root.querySelector("#lr-km");
        if (!kmEl) return;
        const isEn = ctx.lang() === "en";
        const sec = Number(NC.state.count);
        const km = sec * 299792.458;
        const au = km / 149597870.7;
        kmEl.textContent = ctx.fmtNum(Math.floor(km)) + " km";
        root.querySelector("#lr-au").textContent = au.toLocaleString(ctx.loc(), { maximumFractionDigits: 3 }) + (isEn ? " AU" : " AE");

        const stops = [
          { s: 1.28,    n: isEn ? "Moon" : "Mond" },
          { s: 499,     n: isEn ? "Sun (1 AU)" : "Sonne (1 AE)" },
          { s: 751,     n: isEn ? "Mars (avg)" : "Mars (Ø)" },
          { s: 2595,    n: "Jupiter" },
          { s: 4760,    n: "Saturn" },
          { s: 19700,   n: "Pluto" },
          { s: 82500,   n: "Voyager 1" },
          { s: 134000000, n: "Proxima Centauri" }
        ];
        const host = root.querySelector("#lr-stops");
        host.textContent = "";
        for (const st of stops) {
          const hit = sec >= st.s;
          const card = document.createElement("div");
          card.className = "ms-item" + (hit ? " unlocked" : "");
          card.innerHTML = `<div class="ms-title">${st.n}</div><div class="ms-target">${ctx.fmtNum(Math.round(st.s))} s</div><div class="ms-state">${hit ? "★ PASSIERT" : (isEn ? "AHEAD" : "VOR DIR")}</div>`;
          host.appendChild(card);
        }
      }
    },

    // #22 TAGESLICHT- & DÄMMERUNGSKARTE
    {
      id: "daylight_map",
      icon: "🌅",
      cat: "space",
      world: 3,
      name: { de: "Tageslicht & Dämmerung", en: "Daylight & Twilight" },
      desc: {
        de: "Sonnenaufgang, Sonnenuntergang, Goldene Stunde & Tageslänge als 24h-Lichtbalken.",
        en: "Sunrise, sunset, golden hour & day length shown on a live 24h light strip."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ lat: 53.47 });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "DAYLIGHT, GOLDEN & BLUE HOUR" : "TAGESLICHT, GOLDENE & BLAUE STUNDE"}</div>
            <label class="custom-color-wrap">${isEn ? "Lat °N:" : "Breitengrad °N:"}
              <input type="number" id="dl-lat" class="field-input pomo-num" min="-64" max="64" step="0.5" value="${store.lat}">
            </label>
          </div>
          <div class="stats-grid" style="margin-bottom:10px">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "SUNRISE (SOLAR)" : "SONNENAUFGANG (CA.)"}</div><div class="stat-value" id="dl-rise">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "SUNSET (SOLAR)" : "SONNENUNTERGANG (CA.)"}</div><div class="stat-value" id="dl-set">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "DAY LENGTH" : "TAGESLÄNGE"}</div><div class="stat-value" id="dl-len">–</div></div>
          </div>
          <div class="yc-progress-box">
            <div class="tb-head"><span class="tb-name" id="dl-phase">–</span><span class="tb-rem" id="dl-golden">–</span></div>
            <div style="position:relative;height:18px;border-radius:9px;overflow:hidden;border:1px solid var(--border)" id="dl-strip">
              <div id="dl-needle" style="position:absolute;top:0;bottom:0;width:3px;background:#fff;box-shadow:0 0 8px #fff"></div>
            </div>
          </div>
        `;
        root.querySelector("#dl-lat").addEventListener("change", (e) => {
          store.lat = Math.max(-64, Math.min(64, Number(e.target.value) || 53.47));
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const riseEl = root.querySelector("#dl-rise");
        if (!riseEl) return;
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ lat: 53.47 });
        const now = new Date();
        const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
        const decl = 23.44 * Math.sin(((2 * Math.PI) / 365) * (doy - 81)) * (Math.PI / 180);
        const latR = store.lat * (Math.PI / 180);
        const cosH = Math.max(-1, Math.min(1, -Math.tan(latR) * Math.tan(decl)));
        const halfDayH = (Math.acos(cosH) * 180) / Math.PI / 15;
        const riseH = 12 - halfDayH;
        const setH = 12 + halfDayH;
        const lenH = halfDayH * 2;
        const curH = now.getHours() + now.getMinutes() / 60;

        riseEl.textContent = formatHM(riseH);
        root.querySelector("#dl-set").textContent = formatHM(setH);
        root.querySelector("#dl-len").textContent = `${Math.floor(lenH)}h ${pad2(Math.round((lenH % 1) * 60))}m`;

        const rPct = (riseH / 24) * 100;
        const sPct = (setH / 24) * 100;
        const strip = root.querySelector("#dl-strip");
        strip.style.background = `linear-gradient(90deg,#050b16 0%,#0b1e36 ${Math.max(0, rPct - 5)}%,#ffd166 ${rPct}%,#45f0ff ${(rPct + sPct) / 2}%,#ffd166 ${sPct}%,#0b1e36 ${Math.min(100, sPct + 5)}%,#050b16 100%)`;
        root.querySelector("#dl-needle").style.left = ((curH / 24) * 100).toFixed(2) + "%";

        let phase = isEn ? "Night" : "Nacht";
        if (Math.abs(curH - riseH) <= 0.8 || Math.abs(curH - setH) <= 0.8) phase = isEn ? "✨ Golden Hour" : "✨ Goldene Stunde";
        else if (curH > riseH && curH < setH) phase = isEn ? "☀ Daylight" : "☀ Tageslicht";
        else if (Math.abs(curH - riseH) <= 1.5 || Math.abs(curH - setH) <= 1.5) phase = isEn ? "🌆 Blue Hour" : "🌆 Blaue Stunde";

        root.querySelector("#dl-phase").textContent = phase;
        root.querySelector("#dl-golden").textContent = `${isEn ? "Evening Golden Hour" : "Abend-Goldstunde"}: ${formatHM(setH - 0.8)} – ${formatHM(setH)}`;
      }
    },

    // #23 GEZEITEN-UHR (EBBE & FLUT)
    {
      id: "tide_clock",
      icon: "🌊",
      cat: "space",
      world: 3,
      name: { de: "Gezeiten-Uhr (Ebbe/Flut)", en: "Tide Clock (Lunar)" },
      desc: {
        de: "Astronomische Mond-Gezeitenwelle (12h 25m) inkl. einstellbarem Hafen-Versatz & Welle.",
        en: "Astronomical lunar tide cycle (12h 25m) with adjustable port offset & live wave."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ offsetMin: 0 });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LUNAR TIDE CLOCK (M2 CYCLE 12h 25m)" : "GEZEITEN-UHR · EBBE & FLUT (MOND-ZYKLUS 12h 25m)"}</div>
            <label class="custom-color-wrap">${isEn ? "Port offset (min):" : "Hafen-Versatz (Min):"}
              <input type="number" id="td-off" class="field-input pomo-num" min="-360" max="360" step="10" value="${store.offsetMin}">
            </label>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:10px">
            <canvas id="td-cv" width="720" height="170" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="stats-grid">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "CURRENT TIDE" : "AKTUELLE STRÖMUNG"}</div><div class="stat-value" id="td-state" style="font-size:15px">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "LEVEL" : "PEGELSTAND"}</div><div class="stat-value" id="td-lvl">50 %</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "NEXT TURN IN" : "NÄCHSTER WECHSEL IN"}</div><div class="stat-value" id="td-next" style="font-size:15px">–</div></div>
          </div>
        `;
        root.querySelector("#td-off").addEventListener("change", (e) => {
          store.offsetMin = Number(e.target.value) || 0;
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const cv = root.querySelector("#td-cv");
        if (!cv) return;
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ offsetMin: 0 });
        const M2 = 44714.164; // 12h 25m 14.16s in Sekunden
        const refSec = Date.UTC(2026, 0, 1, 0, 0, 0) / 1000;
        const nowSec = Date.now() / 1000 + (store.offsetMin || 0) * 60;
        const phase = (((nowSec - refSec) % M2) + M2) % M2 / M2; // 0..1 (0=Hochwasser, 0.5=Niedrigwasser)
        const level = (Math.cos(phase * Math.PI * 2) + 1) / 2;
        const rising = phase > 0.5;
        const nextTurnSec = Math.round((rising ? (1 - phase) : (0.5 - phase)) * M2);

        const c = cv.getContext("2d");
        const W = cv.width, H = cv.height;
        const pal = getPalette();
        c.fillStyle = "rgba(4, 10, 12, 0.94)";
        c.fillRect(0, 0, W, H);

        c.strokeStyle = pal.cyan; c.lineWidth = 2.5;
        c.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const p = (phase - 0.5 + x / W) * Math.PI * 2;
          const y = H * 0.5 - Math.cos(p) * (H * 0.34);
          if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();

        // Aktueller Punkt in der Mitte
        const curY = H * 0.5 - Math.cos(phase * Math.PI * 2) * (H * 0.34);
        c.strokeStyle = pal.gold; c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(W / 2, 10); c.lineTo(W / 2, H - 10); c.stroke();
        c.setLineDash([]);
        c.fillStyle = pal.green;
        c.beginPath(); c.arc(W / 2, curY, 6, 0, Math.PI * 2); c.fill();

        root.querySelector("#td-state").textContent = rising
          ? (isEn ? "▲ Rising (Flood)" : "▲ Auflaufend (Flut)")
          : (isEn ? "▼ Falling (Ebb)" : "▼ Ablaufend (Ebbe)");
        root.querySelector("#td-lvl").textContent = Math.round(level * 100) + " %";
        root.querySelector("#td-next").textContent = `${rising ? (isEn ? "High" : "HW") : (isEn ? "Low" : "NW")}: ${ctx.fmtDur(BigInt(nextTurnSec))}`;
      }
    },

    // #24 SCHALTJAHR- & SCHALTSEKUNDEN-ARCHIV
    {
      id: "leap_archive",
      icon: "🐸",
      cat: "space",
      world: 3,
      name: { de: "Schaltjahr & Schaltsekunden", en: "Leap Year & Seconds" },
      desc: {
        de: "Countdown bis zum nächsten 29. Februar + Archiv aller 27 historischen Schaltsekunden.",
        en: "Countdown to the next Feb 29 + archive of all 27 historical leap seconds."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const leaps = ["1972 (×2)","1973","1974","1975","1976","1977","1978","1979","1981","1982","1983","1985","1987","1989","1990","1992","1993","1994","1995","1997","1998","2005","2008","2012","2015","2016"];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "LEAP DAY COUNTDOWN & 27 LEAP SECONDS" : "SCHALTJAHR-COUNTDOWN & 27 SCHALTSEKUNDEN"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker" id="lp-next-lbl">29.02.2028</div>
            <div class="yc-big" id="lp-cd" style="font-size:clamp(18px,3vw,30px)">–</div>
            <div class="mod-card-desc" id="lp-sec" style="margin-top:4px;color:var(--cyan);font-family:Consolas,monospace;font-weight:700">–</div>
          </div>
          <div class="sub-title" style="margin-bottom:6px">${isEn ? "ALL 27 UTC LEAP SECONDS (1972–2016)" : "ALLE 27 UTC-SCHALTSEKUNDEN (1972–2016)"}</div>
          <div class="seals-row" style="margin-bottom:8px">${leaps.map(y => `<span class="seal-badge">${y}</span>`).join("")}</div>
          <div class="stat-sub">${isEn ? "Because Earth's rotation fluctuates slightly, 27 extra seconds have been inserted into UTC since 1972." : "Da die Erdrotation minimal schwankt, wurden seit 1972 insgesamt 27 zusätzliche Schaltsekunden in die Weltzeit UTC eingefügt."}</div>
        `;
      },
      update(root, ctx) {
        const cdEl = root.querySelector("#lp-cd");
        if (!cdEl) return;
        const now = new Date();
        let y = now.getFullYear();
        const isLeap = (yr) => (yr % 4 === 0 && yr % 100 !== 0) || yr % 400 === 0;
        while (!isLeap(y) || new Date(y, 1, 29, 0, 0, 0).getTime() <= now.getTime()) y++;
        const target = new Date(y, 1, 29, 0, 0, 0).getTime();
        const rem = BigInt(Math.max(0, Math.floor((target - now.getTime()) / 1000)));
        const isEn = ctx.lang() === "en";
        root.querySelector("#lp-next-lbl").textContent = `${isEn ? "NEXT LEAP DAY" : "NÄCHSTER SCHALTTAG"}: 29.02.${y}`;
        cdEl.textContent = ctx.fmtDur(rem);
        const secEl = root.querySelector("#lp-sec");
        if (secEl) secEl.textContent = `${ctx.fmtNum(rem)} ${isEn ? "sec" : "Sek."}`;
      }
    },

    // #25 PLANETEN-PARADE (LIVE-ORRERY)
    {
      id: "solar_orrery",
      icon: "☀",
      cat: "space",
      world: 3,
      name: { de: "Planeten-Parade (Orrery)", en: "Live Solar Orrery" },
      desc: {
        de: "Live-Positionen von Merkur bis Saturn auf ihren realen Umlaufbahnen + Zeitsprung.",
        en: "Real orbital positions of Mercury through Saturn today + time-jump preview."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE SOLAR SYSTEM ORRERY (J2000)" : "PLANETEN-PARADE · LIVE-ORRERY (MERKUR BIS SATURN)"}</div>
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip orr-jump active" data-d="0">${isEn ? "Today" : "Heute"}</button>
              <button type="button" class="filter-chip orr-jump" data-d="365">+1 J</button>
              <button type="button" class="filter-chip orr-jump" data-d="1826">+5 J</button>
            </div>
          </div>
          <div class="cosmic-canvas-wrap">
            <canvas id="orr-cv" width="720" height="320" style="display:block;width:100%;height:auto"></canvas>
          </div>
        `;
        root.dataset.offsetDays = "0";
        root.querySelectorAll(".orr-jump").forEach(btn => {
          btn.addEventListener("click", () => {
            root.dataset.offsetDays = btn.dataset.d;
            root.querySelectorAll(".orr-jump").forEach(b => b.classList.toggle("active", b === btn));
            this.update(root, ctx);
          });
        });
      },
      update(root) {
        const cv = root.querySelector("#orr-cv");
        if (!cv) return;
        const c = cv.getContext("2d");
        const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2;
        const pal = getPalette();
        const offDays = Number(root.dataset.offsetDays) || 0;
        const daysSinceJ2000 = (Date.now() - Date.UTC(2000, 0, 1, 12, 0)) / 86400000 + offDays;

        c.fillStyle = "rgba(3, 8, 10, 0.96)";
        c.fillRect(0, 0, W, H);

        // Sonne
        const sg = c.createRadialGradient(cx, cy, 2, cx, cy, 16);
        sg.addColorStop(0, "#fff8d6"); sg.addColorStop(0.6, pal.gold); sg.addColorStop(1, "rgba(214,189,120,0)");
        c.fillStyle = sg; c.beginPath(); c.arc(cx, cy, 16, 0, Math.PI * 2); c.fill();

        const planets = [
          { n: "Me", per: 87.97,   L0: 252.25, r: 30,  sz: 3.2, col: "#b5c2cc" },
          { n: "Ve", per: 224.70,  L0: 181.98, r: 48,  sz: 4.5, col: "#ffd166" },
          { n: "Er", per: 365.256, L0: 100.46, r: 68,  sz: 5.0, col: pal.cyan },
          { n: "Ma", per: 686.98,  L0: 355.45, r: 88,  sz: 4.2, col: "#ff6b81" },
          { n: "Ju", per: 4332.59, L0: 34.40,  r: 116, sz: 8.0, col: "#f4a261" },
          { n: "Sa", per: 10759.2, L0: 49.94,  r: 144, sz: 7.0, col: pal.gold }
        ];

        c.font = "700 10px Consolas, monospace";
        for (const p of planets) {
          c.strokeStyle = pal.green; c.globalAlpha = 0.16; c.lineWidth = 1;
          c.beginPath(); c.arc(cx, cy, p.r, 0, Math.PI * 2); c.stroke();
          c.globalAlpha = 1;

          const deg = (p.L0 + (360 / p.per) * daysSinceJ2000) % 360;
          const rad = (deg * Math.PI) / 180;
          const x = cx + Math.cos(rad) * p.r;
          const y = cy - Math.sin(rad) * p.r;
          c.fillStyle = p.col;
          c.beginPath(); c.arc(x, y, p.sz, 0, Math.PI * 2); c.fill();
          c.fillStyle = pal.words;
          c.fillText(p.n, x + p.sz + 4, y + 3);
        }
      }
    },

    // #26 RAUMSCHIFF-REISEZEIT-RECHNER
    {
      id: "space_travel",
      icon: "🚀",
      cat: "space",
      world: 3,
      name: { de: "Raumschiff-Reisezeit", en: "Starship Travel Calc" },
      desc: {
        de: "Wie weit dich dein Zählerstand mit Apollo, Voyager, Solar Probe oder Lichtsegel brächte.",
        en: "How far your counter would take you aboard Apollo, Voyager, Solar Probe or a Lightsail."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "STARSHIP DISTANCE SINCE SECOND 0" : "RAUMSCHIFF-REICHWEITE SEIT DEINER SEKUNDE 0"}</div></div>
          <div class="tb-list" id="st-list"></div>
        `;
      },
      update(root, ctx) {
        const host = root.querySelector("#st-list");
        if (!host) return;
        const isEn = ctx.lang() === "en";
        const sec = Number(NC.state.count);
        const ships = [
          { n: "Apollo 11 (11 km/s)", kmS: 11, targetKm: 384400, targetName: isEn ? "Moon" : "Mond" },
          { n: "Voyager 1 (17 km/s)", kmS: 17, targetKm: 225000000, targetName: "Mars" },
          { n: "Parker Solar Probe (190 km/s)", kmS: 190, targetKm: 778500000, targetName: "Jupiter" },
          { n: isEn ? "Fusion Drive (1% c)" : "Fusionsantrieb (1 % c)", kmS: 2998, targetKm: 5900000000, targetName: "Pluto" },
          { n: isEn ? "Laser Lightsail (10% c)" : "Laser-Lichtsegel (10 % c)", kmS: 29979, targetKm: 4.02e13, targetName: "Proxima Centauri" }
        ];
        host.textContent = "";
        for (const s of ships) {
          const dist = sec * s.kmS;
          const pct = Math.min(100, (dist / s.targetKm) * 100);
          const row = document.createElement("div");
          row.className = "tb-row";
          row.innerHTML = `
            <div class="tb-head">
              <span class="tb-name">${s.n} → ${s.targetName}</span>
              <span class="tb-vals"><span class="tb-pct">${ctx.fmtNum(Math.floor(dist))} km</span><span class="tb-rem">${pct.toFixed(2)} %</span></span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.max(1, pct).toFixed(2)}%"></div></div>
          `;
          host.appendChild(row);
        }
      }
    },

    // #27 HALBWERTSZEIT-SIMULATOR
    {
      id: "halflife_sim",
      icon: "☢",
      cat: "space",
      world: 3,
      name: { de: "Halbwertszeit-Simulator", en: "Half-Life Simulator" },
      desc: {
        de: "100 leuchtende Atome: Beobachte im echten 1-Sekunden-Takt den radioaktiven Zerfall.",
        en: "100 glowing atoms: watch statistical radioactive decay tick live every second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE RADIOACTIVE HALF-LIFE SIMULATOR (100 ATOMS)" : "HALBWERTSZEIT-SIMULATOR (100 ATOME LIVE)"}</div>
            <div class="controls-group">
              <select id="hl-iso" class="field-input" style="width:auto;padding:5px 9px">
                <option value="10">Demo-Isotop (T½ = 10 s)</option>
                <option value="30">Neon-19 (T½ = 30 s)</option>
                <option value="122">${isEn ? "Oxygen-15 (T½ = 122 s)" : "Sauerstoff-15 (T½ = 122 s)"}</option>
              </select>
              <button type="button" id="hl-reset" class="capsule-btn secondary">↺ RESET</button>
            </div>
          </div>
          <div id="hl-grid" style="display:grid;grid-template-columns:repeat(10,1fr);gap:5px;max-width:340px;margin:0 auto 10px"></div>
          <div class="radar-bar" style="margin-top:0">
            <span id="hl-rem">100 / 100</span>
            <span id="hl-elapsed">0 s</span>
          </div>
        `;
        root._atoms = new Array(100).fill(true);
        root._elapsed = 0;
        const renderGrid = () => {
          const g = root.querySelector("#hl-grid");
          g.textContent = "";
          let alive = 0;
          root._atoms.forEach(a => {
            if (a) alive++;
            const dot = document.createElement("div");
            dot.style.cssText = `aspect-ratio:1;border-radius:50%;border:1px solid var(--border);background:${a ? "var(--green)" : "rgba(255,255,255,.06)"};box-shadow:${a ? "0 0 8px rgba(var(--green-rgb),.6)" : "none"}`;
            g.appendChild(dot);
          });
          root.querySelector("#hl-rem").textContent = `${isEn ? "Active atoms" : "Aktive Atome"}: ${alive} / 100`;
          root.querySelector("#hl-elapsed").textContent = `${root._elapsed} s`;
        };
        root._renderHl = renderGrid;
        root.querySelector("#hl-reset").addEventListener("click", () => {
          root._atoms = new Array(100).fill(true);
          root._elapsed = 0;
          renderGrid();
        });
        renderGrid();
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._atoms) return;
        const halfLife = Number(root.querySelector("#hl-iso").value) || 10;
        const pDecay = 1 - Math.pow(0.5, 1 / halfLife);
        root._elapsed += 1;
        for (let i = 0; i < 100; i++) {
          if (root._atoms[i] && Math.random() < pDecay) root._atoms[i] = false;
        }
        root._renderHl();
      }
    },

    // #28 ENTROPIE-SANDUHR (DIGITALER ZERFALL)
    {
      id: "entropy_glass",
      icon: "⏳",
      cat: "space",
      world: 3,
      name: { de: "Entropie-Sanduhr", en: "Entropy Hourglass" },
      desc: {
        de: "Ein geordnetes Neon-Mosaik, das jede Sekunde durch einen zufälligen Tausch ins Chaos gleitet.",
        en: "An ordered neon mosaic drifting toward chaos by 1 random swap every single second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "DIGITAL ENTROPY (2ND LAW OF THERMODYNAMICS)" : "ENTROPIE-SANDUHR · ORDNUNG → CHAOS (+1/SEK.)"}</div>
            <button type="button" id="ent-reset" class="capsule-btn secondary">${isEn ? "↺ RESTORE ORDER" : "↺ ORDNUNG HERSTELLEN"}</button>
          </div>
          <div id="ent-grid" style="display:grid;grid-template-columns:repeat(16,1fr);gap:3px;max-width:460px;margin:0 auto 10px"></div>
          <div class="radar-bar" style="margin-top:0">
            <span id="ent-ord">100 %</span>
            <span id="ent-swaps">0</span>
          </div>
        `;
        const reset = () => {
          root._cells = Array.from({ length: 128 }, (_, i) => i < 64 ? 1 : 0);
          root._swaps = 0;
          draw();
        };
        const draw = () => {
          const g = root.querySelector("#ent-grid");
          g.textContent = "";
          let ordered = 0;
          root._cells.forEach((v, i) => {
            if ((i < 64 && v === 1) || (i >= 64 && v === 0)) ordered++;
            const el = document.createElement("div");
            el.style.cssText = `aspect-ratio:1;border-radius:3px;background:${v ? "var(--green)" : "rgba(var(--cyan-rgb),.18)"}`;
            g.appendChild(el);
          });
          const pct = Math.max(0, Math.round(((ordered / 128) - 0.5) * 200));
          root.querySelector("#ent-ord").textContent = `${isEn ? "Order" : "Ordnung"}: ${pct} %`;
          root.querySelector("#ent-swaps").textContent = `${isEn ? "Swaps" : "Vertauschungen"}: ${root._swaps}`;
        };
        root._drawEnt = draw;
        root.querySelector("#ent-reset").addEventListener("click", reset);
        reset();
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._cells) return;
        const a = Math.floor(Math.random() * 128);
        const b = Math.floor(Math.random() * 128);
        [root._cells[a], root._cells[b]] = [root._cells[b], root._cells[a]];
        root._swaps++;
        root._drawEnt();
      }
    },

    // #29 QUARZ- & BROWSER-DRIFT-MONITOR
    {
      id: "quartz_drift",
      icon: "⚛",
      cat: "space",
      world: 3,
      name: { de: "Quarz-Drift-Monitor", en: "Quartz Drift Monitor" },
      desc: {
        de: "Misst live die Millisekunden-Abweichung zwischen Systemuhr (Date) & Quarz (performance.now).",
        en: "Measures millisecond drift between wall clock (Date.now) and monotonic quartz (performance.now)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._baseDate = Date.now();
        root._basePerf = performance.now();
        root._history = [];
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "WALL-CLOCK VS. QUARTZ DRIFT MONITOR" : "QUARZ- & SYSTEMUHR-DRIFT-MONITOR"}</div>
            <span class="radar-badge" id="qd-val">0.00 ms</span>
          </div>
          <div class="cosmic-canvas-wrap">
            <canvas id="qd-cv" width="720" height="160" style="display:block;width:100%;height:auto"></canvas>
          </div>
        `;
      },
      update(root) {
        const cv = root.querySelector("#qd-cv");
        if (!cv) return;
        const drift = (Date.now() - root._baseDate) - (performance.now() - root._basePerf);
        root._history.push(drift);
        if (root._history.length > 60) root._history.shift();
        root.querySelector("#qd-val").textContent = `${drift >= 0 ? "+" : ""}${drift.toFixed(2)} ms`;

        const c = cv.getContext("2d");
        const W = cv.width, H = cv.height;
        const pal = getPalette();
        c.fillStyle = "rgba(4, 10, 9, 0.94)";
        c.fillRect(0, 0, W, H);
        c.strokeStyle = pal.muted; c.globalAlpha = 0.3;
        c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
        c.globalAlpha = 1;

        const maxAbs = Math.max(5, ...root._history.map(v => Math.abs(v)));
        c.strokeStyle = pal.cyan; c.lineWidth = 2;
        c.beginPath();
        root._history.forEach((v, i) => {
          const x = 12 + (i / Math.max(1, root._history.length - 1)) * (W - 24);
          const y = H / 2 - (v / maxAbs) * (H * 0.4);
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        c.stroke();
      }
    },

    // #30 KOSMISCHE STRECKEN-UMRECHNUNG
    {
      id: "cosmic_scale",
      icon: "🌠",
      cat: "space",
      world: 3,
      name: { de: "Kosmische Maßstäbe", en: "Cosmic Scale Units" },
      desc: {
        de: "Übersetzt deine Sekundenzahl live in Lichtsekunden, Monddistanzen, Lichtstunden & Parsec.",
        en: "Translates your second counter live into light-seconds, Lunar Distances, AU & Parsecs."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "YOUR SECONDS IN COSMIC DISTANCE UNITS" : "DEINE SEKUNDEN IN KOSMISCHEN MASSSTÄBEN"}</div></div>
          <div class="stats-grid" id="cs-grid"></div>
        `;
      },
      update(root, ctx) {
        const grid = root.querySelector("#cs-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const s = Number(NC.state.count);
        const km = s * 299792.458;
        const items = [
          { k: isEn ? "LIGHT-SECONDS" : "LICHTSEKUNDEN", v: ctx.fmtNum(s) },
          { k: isEn ? "EARTH EQUATORS" : "ERDUMRUNDUNGEN", v: ctx.fmtNum(Math.floor(km / 40075)) },
          { k: isEn ? "LUNAR DISTANCES (LD)" : "MONDDISTANZEN (LD)", v: (km / 384400).toLocaleString(ctx.loc(), { maximumFractionDigits: 1 }) },
          { k: isEn ? "LIGHT-HOURS" : "LICHTSTUNDEN", v: (s / 3600).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) },
          { k: isEn ? "LIGHT-DAYS" : "LICHTTAGE", v: (s / 86400).toLocaleString(ctx.loc(), { maximumFractionDigits: 3 }) },
          { k: "PARSEC", v: (s / 102875700).toExponential(3) }
        ];
        grid.textContent = "";
        for (const it of items) {
          const card = document.createElement("div");
          card.className = "stat-card";
          card.innerHTML = `<div class="stat-kicker">${it.k}</div><div class="stat-value" style="font-size:16px">${it.v}</div>`;
          grid.appendChild(card);
        }
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
