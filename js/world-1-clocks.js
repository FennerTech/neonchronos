/* ==========================================================================
   NEON CHRONOS – Welt 1 (Paket 2): Exotische Uhren & Zeitsysteme (#1–#10)
   100 % lokal, zweisprachig DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function toRomanSmall(n) {
    if (n <= 0) return "0";
    const pairs = [[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    let v = Math.floor(n), out = "";
    for (const [num, sym] of pairs) { while (v >= num) { out += sym; v -= num; } }
    return out;
  }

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

  // ====================
  // WORTUHR-HELPER (#5 QLOCKTWO-STIL DE & EN)
  // ====================
  const WC_DE_ROWS = [
    "ESKISTAFÜNF",
    "ZEHNZWANZIG",
    "DREIVIERTEL",
    "VORFUNKNACH",
    "HALBAELFÜNF",
    "EINSXAMZWEI",
    "DREIPMJVIER",
    "SECHSNLACHT",
    "SIEBENZWÖLF",
    "ZEHNEUNKUHR"
  ];

  const WC_EN_ROWS = [
    "ITLISASTIME",
    "ACQUARTERDC",
    "TWENTYFIVEX",
    "HALFBTENFTO",
    "PASTERUNINE",
    "ONESIXTHREE",
    "FOURFIVETWO",
    "EIGHTELEVEN",
    "SEVENTWELVE",
    "TENSEOCLOCK"
  ];

  function getWordClockLit(now, isEn) {
    const lit = new Set();
    const mark = (r, c, len) => { for (let i = 0; i < len; i++) lit.add(`${r},${c + i}`); };
    const m = now.getMinutes();
    const m5 = Math.floor(m / 5) * 5;
    let h = now.getHours() % 12;

    if (!isEn) {
      mark(0, 0, 2); mark(0, 3, 3); // ES IST
      if (m5 >= 25) h = (h + 1) % 12;
      if (m5 === 0) mark(9, 8, 3); // UHR
      else if (m5 === 5) { mark(0, 7, 4); mark(3, 7, 4); } // FÜNF NACH
      else if (m5 === 10) { mark(1, 0, 4); mark(3, 7, 4); } // ZEHN NACH
      else if (m5 === 15) { mark(2, 4, 7); mark(3, 7, 4); } // VIERTEL NACH
      else if (m5 === 20) { mark(1, 4, 7); mark(3, 7, 4); } // ZWANZIG NACH
      else if (m5 === 25) { mark(0, 7, 4); mark(3, 0, 3); mark(4, 0, 4); } // FÜNF VOR HALB
      else if (m5 === 30) { mark(4, 0, 4); } // HALB
      else if (m5 === 35) { mark(0, 7, 4); mark(3, 7, 4); mark(4, 0, 4); } // FÜNF NACH HALB
      else if (m5 === 40) { mark(1, 4, 7); mark(3, 0, 3); } // ZWANZIG VOR
      else if (m5 === 45) { mark(2, 4, 7); mark(3, 0, 3); } // VIERTEL VOR
      else if (m5 === 50) { mark(1, 0, 4); mark(3, 0, 3); } // ZEHN VOR
      else if (m5 === 55) { mark(0, 7, 4); mark(3, 0, 3); } // FÜNF VOR

      const hoursDe = {
        0: [8, 6, 5], // ZWÖLF
        1: m5 === 0 ? [5, 0, 3] : [5, 0, 4], // EIN / EINS
        2: [5, 7, 4], // ZWEI
        3: [6, 0, 4], // DREI
        4: [6, 7, 4], // VIER
        5: [4, 7, 4], // FÜNF
        6: [7, 0, 5], // SECHS
        7: [8, 0, 6], // SIEBEN
        8: [7, 7, 4], // ACHT
        9: [9, 3, 4], // NEUN
        10: [9, 0, 4], // ZEHN
        11: [4, 5, 3]  // ELF
      };
      const hp = hoursDe[h];
      if (hp) mark(hp[0], hp[1], hp[2]);
    } else {
      mark(0, 0, 2); mark(0, 3, 2); // IT IS
      if (m5 >= 35) h = (h + 1) % 12;
      if (m5 === 0) mark(9, 5, 6); // OCLOCK
      else if (m5 === 5) { mark(2, 6, 4); mark(4, 0, 4); } // FIVE PAST
      else if (m5 === 10) { mark(3, 5, 3); mark(4, 0, 4); } // TEN PAST
      else if (m5 === 15) { mark(1, 2, 7); mark(4, 0, 4); } // QUARTER PAST
      else if (m5 === 20) { mark(2, 0, 6); mark(4, 0, 4); } // TWENTY PAST
      else if (m5 === 25) { mark(2, 0, 10); mark(4, 0, 4); } // TWENTYFIVE PAST
      else if (m5 === 30) { mark(3, 0, 4); mark(4, 0, 4); } // HALF PAST
      else if (m5 === 35) { mark(2, 0, 10); mark(3, 9, 2); } // TWENTYFIVE TO
      else if (m5 === 40) { mark(2, 0, 6); mark(3, 9, 2); } // TWENTY TO
      else if (m5 === 45) { mark(1, 2, 7); mark(3, 9, 2); } // QUARTER TO
      else if (m5 === 50) { mark(3, 5, 3); mark(3, 9, 2); } // TEN TO
      else if (m5 === 55) { mark(2, 6, 4); mark(3, 9, 2); } // FIVE TO

      const hoursEn = {
        0: [8, 5, 6], // TWELVE
        1: [5, 0, 3], // ONE
        2: [6, 8, 3], // TWO
        3: [5, 6, 5], // THREE
        4: [6, 0, 4], // FOUR
        5: [6, 4, 4], // FIVE
        6: [5, 3, 3], // SIX
        7: [8, 0, 5], // SEVEN
        8: [7, 0, 5], // EIGHT
        9: [4, 7, 4], // NINE
        10: [9, 0, 3], // TEN
        11: [7, 5, 6]  // ELEVEN
      };
      const hp = hoursEn[h];
      if (hp) mark(hp[0], hp[1], hp[2]);
    }
    return { lit, dots: m % 5 };
  }

  // ====================
  // REGISTRIERUNG WELT 1 (#1–#10)
  // ====================
  NC.ext.registerWorld([
    // #1 DEZIMALZEIT (FRANZÖSISCHE REVOLUTIONSUHR)
    {
      id: "dec_clock",
      icon: "🔟",
      cat: "clocks",
      world: 1,
      name: { de: "Dezimalzeit", en: "Decimal Time" },
      desc: {
        de: "Französische Revolutionsuhr: 10 Stunden à 100 Minuten à 100 Sekunden live.",
        en: "French Revolutionary Clock: 10 hours of 100 minutes of 100 seconds live."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "FRENCH REVOLUTIONARY DECIMAL TIME (10:100:100)" : "DEZIMALZEIT · FRANZÖSISCHE REVOLUTIONSUHR (10:100:100)"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "CURRENT DECIMAL TIME" : "AKTUELLE DEZIMALZEIT"}</div>
            <div class="yc-big" id="dec-main" style="font-size:clamp(32px,6vw,54px)">0:00:00</div>
            <div class="mod-card-desc" id="dec-sub" style="margin-top:6px"></div>
          </div>
          <div class="yc-progress-box">
            <div class="tb-head">
              <span class="tb-name">${isEn ? "DECIMAL DAY (100,000 DEC. SECONDS)" : "DEZIMAL-TAG (100.000 DEZIMALSEKUNDEN)"}</span>
              <span class="tb-pct" id="dec-pct">0 %</span>
            </div>
            <div class="progress-track"><div class="progress-fill" id="dec-bar"></div></div>
            <div class="stat-sub" style="margin-top:8px">${isEn ? "1 decimal second = 0.864 standard seconds · 1 decimal hour = 2h 24m." : "1 Dezimalsekunde = 0,864 SI-Sekunden · 1 Dezimalstunde = 2 Std. 24 Min."}</div>
          </div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const msDay = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) * 1000 + now.getMilliseconds();
        const decTotal = Math.floor((msDay / 86400000) * 100000);
        const dh = Math.floor(decTotal / 10000);
        const dm = Math.floor((decTotal % 10000) / 100);
        const ds = decTotal % 100;
        const pct = (msDay / 86400000) * 100;
        const m = root.querySelector("#dec-main");
        if (!m) return;
        m.textContent = `${dh}:${pad2(dm)}:${pad2(ds)}`;
        root.querySelector("#dec-sub").textContent = `${ctx.fmtNum(decTotal)} / 100.000 · ${now.toLocaleTimeString(ctx.loc())}`;
        root.querySelector("#dec-pct").textContent = pct.toFixed(2) + " %";
        root.querySelector("#dec-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #2 SWATCH INTERNET TIME (.BEATS)
    {
      id: "swatch_beats",
      icon: "🌐",
      cat: "clocks",
      world: 1,
      name: { de: "Internet Time (.beats)", en: "Swatch .beats" },
      desc: {
        de: "Weltweite zeitzonenfreie Zeit in 1.000 Beats pro Tag (@000–@999) + Umrechner.",
        en: "Global timezone-free time in 1,000 beats per day (@000–@999) + converter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SWATCH INTERNET TIME (.BEATS · BMT UTC+1)" : "SWATCH INTERNET TIME (.BEATS · WELTWEIT OHNE ZEITZONEN)"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "GLOBAL INTERNET TIME" : "AKTUELLE .BEATS"}</div>
            <div class="yc-big" id="bt-main" style="font-size:clamp(34px,6vw,54px)">@000.00</div>
            <div class="mod-card-desc" id="bt-rem" style="margin-top:6px"></div>
          </div>
          <div class="yc-progress-box" style="margin-bottom:10px">
            <div class="tb-head"><span class="tb-name">000 → 1000 .BEATS</span><span class="tb-pct" id="bt-pct">0 %</span></div>
            <div class="progress-track"><div class="progress-fill" id="bt-bar"></div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT LOCAL TIME → .BEATS" : "ORTSZEIT → .BEATS UMRECHNEN"}</div>
            <div class="oracle-row">
              <input type="time" id="bt-conv-in" class="field-input" value="12:00" style="max-width:160px">
              <span class="radar-badge" id="bt-conv-out">@500.00</span>
            </div>
          </div>
        `;
        const conv = () => {
          const v = root.querySelector("#bt-conv-in").value;
          const m = /^(\d{2}):(\d{2})$/.exec(v || "");
          if (!m) return;
          const d = new Date();
          d.setHours(Number(m[1]), Number(m[2]), 0, 0);
          const utcSec = d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds();
          const bmtSec = (utcSec + 3600) % 86400;
          const beats = (bmtSec / 86.4).toFixed(2).padStart(6, "0");
          root.querySelector("#bt-conv-out").textContent = `@${beats}`;
        };
        root.querySelector("#bt-conv-in").addEventListener("input", conv);
        conv();
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const now = new Date();
        const utcMs = (now.getUTCHours() * 3600 + now.getUTCMinutes() * 60 + now.getUTCSeconds()) * 1000 + now.getUTCMilliseconds();
        const bmtMs = (utcMs + 3600000) % 86400000;
        const beats = bmtMs / 86400;
        const main = root.querySelector("#bt-main");
        if (!main) return;
        main.textContent = `@${beats.toFixed(2).padStart(6, "0")}`;
        const left = (1000 - beats).toFixed(1);
        root.querySelector("#bt-rem").textContent = isEn
          ? `${left} .beats left until @000 · 1 beat = 86.4 s`
          : `Noch ${left} .beats bis @000 · 1 Beat = 86,4 Sek.`;
        const pct = (beats / 10).toFixed(2);
        root.querySelector("#bt-pct").textContent = pct + " %";
        root.querySelector("#bt-bar").style.width = pct + "%";
      }
    },

    // #3 HEXADEZIMAL-UHR
    {
      id: "hex_clock",
      icon: "⬡",
      cat: "clocks",
      world: 1,
      name: { de: "Hexadezimal-Uhr", en: "Hexadecimal Clock" },
      desc: {
        de: "Teilt den Tag in 0x0000 bis 0xFFFF hexadezimale Zeitschritte (16-Bit-Tag).",
        en: "Divides the day into 0x0000 through 0xFFFF hexadecimal ticks (16-bit day)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "16-BIT HEXADECIMAL CLOCK (0x0000 – 0xFFFF)" : "HEXADEZIMAL-UHR · 16-BIT-TAG (0x0000 – 0xFFFF)"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "HEX TIME OF DAY" : "HEX-TAGESZEIT"}</div>
            <div class="yc-big" id="hx-main" style="font-size:clamp(32px,6vw,54px)">0x0_00_0</div>
            <div class="mod-card-desc" id="hx-bin" style="margin-top:6px;font-family:Consolas,monospace;color:var(--cyan)"></div>
          </div>
          <div class="stats-grid">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "HEX HOUR (90m)" : "HEX-STUNDE (90m)"}</div><div class="stat-value" id="hx-h">0</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "HEX MAXIME (5.6m)" : "HEX-MINUTE (5,6m)"}</div><div class="stat-value" id="hx-m">00</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "HEX SEC (1.32s)" : "HEX-SEK. (1,32s)"}</div><div class="stat-value" id="hx-s">0</div></div>
          </div>
        `;
      },
      update(root) {
        const now = new Date();
        const ms = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) * 1000 + now.getMilliseconds();
        const ticks = Math.floor((ms / 86400000) * 65536) & 0xFFFF;
        const hex = ticks.toString(16).toUpperCase().padStart(4, "0");
        const main = root.querySelector("#hx-main");
        if (!main) return;
        main.textContent = `0x${hex[0]}_${hex.slice(1, 3)}_${hex[3]}`;
        root.querySelector("#hx-bin").textContent = "0b " + ticks.toString(2).padStart(16, "0").replace(/(.{4})/g, "$1 ").trim();
        root.querySelector("#hx-h").textContent = "0x" + hex[0];
        root.querySelector("#hx-m").textContent = "0x" + hex.slice(1, 3);
        root.querySelector("#hx-s").textContent = "0x" + hex[3];
      }
    },

    // #4 SCI-FI-STERNZEIT-RECHNER (STARDATE)
    {
      id: "stardate",
      icon: "🖖",
      cat: "clocks",
      world: 1,
      name: { de: "Sternzeit-Rechner", en: "Stardate Calculator" },
      desc: {
        de: "Live-Sternzeit im Sci-Fi-Raumschiff-Format plus Umrechner für jedes Datum.",
        en: "Live Sci-Fi starship stardate plus converter for any calendar date."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SCI-FI STARDATE COMPUTER" : "SCI-FI-STERNZEIT-RECHNER (STARDATE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight">
              <div class="yc-kicker">${isEn ? "CLASSIC STARDATE" : "KLASSISCHE STERNZEIT"}</div>
              <div class="yc-big" id="sd-classic">00000.00</div>
            </div>
            <div class="yc-card">
              <div class="yc-kicker">${isEn ? "DECIMAL YEAR STARDATE" : "DEZIMAL-JAHRES-STERNZEIT"}</div>
              <div class="yc-big" id="sd-dec">2026.0000</div>
            </div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "DATE → STARDATE CONVERTER" : "WUNSCHDATUM → STERNZEIT"}</div>
            <div class="oracle-row">
              <input type="date" id="sd-in" class="field-input" style="max-width:200px">
              <span class="radar-badge" id="sd-out">–</span>
            </div>
          </div>
        `;
        const calcStardate = (d) => {
          const y = d.getFullYear();
          const start = new Date(y, 0, 1).getTime();
          const end = new Date(y + 1, 0, 1).getTime();
          const frac = (d.getTime() - start) / (end - start);
          return {
            classic: ((y - 1987) * 1000 + frac * 1000).toFixed(2),
            dec: (y + frac).toFixed(5)
          };
        };
        const inp = root.querySelector("#sd-in");
        inp.value = NC.formatters.getLocalDateKey();
        const updConv = () => {
          if (!inp.value) return;
          const r = calcStardate(new Date(inp.value + "T12:00:00"));
          root.querySelector("#sd-out").textContent = `SD ${r.classic} · ${r.dec}`;
        };
        inp.addEventListener("input", updConv);
        updConv();
      },
      update(root) {
        const now = new Date();
        const y = now.getFullYear();
        const start = new Date(y, 0, 1).getTime();
        const end = new Date(y + 1, 0, 1).getTime();
        const frac = (now.getTime() - start) / (end - start);
        const cEl = root.querySelector("#sd-classic");
        if (!cEl) return;
        cEl.textContent = ((y - 1987) * 1000 + frac * 1000).toFixed(3);
        root.querySelector("#sd-dec").textContent = (y + frac).toFixed(6);
      }
    },

    // #5 NEON-WORTUHR (QLOCKTWO-STIL)
    {
      id: "word_clock",
      icon: "🔤",
      cat: "clocks",
      world: 1,
      name: { de: "Neon-Wortuhr", en: "Neon Word Clock" },
      desc: {
        de: "Leuchtende 11×10-Buchstaben-Matrix, die deine Uhrzeit als Wörter anzeigt (DE/EN).",
        en: "Glowing 11×10 letter matrix spelling out the current time in words (DE/EN)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const rows = isEn ? WC_EN_ROWS : WC_DE_ROWS;
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "NEON WORD CLOCK MATRIX" : "NEON-WORTUHR · BUCHSTABEN-MATRIX"}</div>
            <div class="wc-dots" id="wcm-dots"><span></span><span></span><span></span><span></span></div>
          </div>
          <div class="wc-matrix" id="wcm-grid"></div>
        `;
        const grid = root.querySelector("#wcm-grid");
        rows.forEach((rowStr, r) => {
          [...rowStr].forEach((ch, c) => {
            const cell = document.createElement("div");
            cell.className = "wc-cell";
            cell.dataset.pos = `${r},${c}`;
            cell.textContent = ch;
            grid.appendChild(cell);
          });
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const { lit, dots } = getWordClockLit(new Date(), isEn);
        root.querySelectorAll(".wc-cell").forEach(cell => {
          cell.classList.toggle("lit", lit.has(cell.dataset.pos));
        });
        root.querySelectorAll("#wcm-dots span").forEach((dot, i) => {
          dot.classList.toggle("lit", i < dots);
        });
      }
    },

    // #6 SONNENUHR & SCHATTEN-KOMPASS
    {
      id: "sundial",
      icon: "☀",
      cat: "clocks",
      world: 1,
      name: { de: "Sonnenuhr & Kompass", en: "Sundial & Sun Compass" },
      desc: {
        de: "Live-Sonnenstand (Höhe & Azimut) mit wanderndem Neon-Schattenzeiger für deinen Breitengrad.",
        en: "Live solar altitude & azimuth with a moving neon shadow dial for your latitude."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ lat: 53.47 });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "NEON SUNDIAL & SOLAR COMPASS" : "NEON-SONNENUHR & SCHATTEN-KOMPASS"}</div>
            <label class="custom-color-wrap">${isEn ? "Latitude °N:" : "Breitengrad °N:"}
              <input type="number" id="sun-lat" class="field-input pomo-num" min="-66" max="66" step="0.5" value="${store.lat}">
            </label>
          </div>
          <div class="fp-layout">
            <canvas id="sun-cv" width="320" height="320" style="width:100%;max-width:280px;margin:0 auto;display:block;border-radius:50%;border:1px solid var(--border);background:rgba(0,0,0,.35)"></canvas>
            <div class="stats-grid" style="grid-template-columns:1fr">
              <div class="stat-card"><div class="stat-kicker">${isEn ? "SOLAR ALTITUDE" : "SONNENHÖHE"}</div><div class="stat-value" id="sun-alt">0°</div></div>
              <div class="stat-card"><div class="stat-kicker">${isEn ? "AZIMUTH (DIRECTION)" : "AZIMUT (HIMMELSRICHTUNG)"}</div><div class="stat-value" id="sun-az">180°</div></div>
              <div class="stat-card"><div class="stat-kicker">${isEn ? "SHADOW ANGLE" : "SCHATTENRICHTUNG"}</div><div class="stat-value" id="sun-sh">0°</div></div>
            </div>
          </div>
        `;
        root.querySelector("#sun-lat").addEventListener("change", (e) => {
          store.lat = Math.max(-66, Math.min(66, Number(e.target.value) || 53.47));
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const cv = root.querySelector("#sun-cv");
        if (!cv) return;
        const store = ctx.getStore({ lat: 53.47 });
        const now = new Date();
        const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
        const decl = 23.44 * Math.sin(((2 * Math.PI) / 365) * (doy - 81)) * (Math.PI / 180);
        const latR = store.lat * (Math.PI / 180);
        const solarH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
        const ha = ((solarH - 12) * 15) * (Math.PI / 180);
        const sinAlt = Math.sin(latR) * Math.sin(decl) + Math.cos(latR) * Math.cos(decl) * Math.cos(ha);
        const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
        const altDeg = (alt * 180) / Math.PI;
        const cosAz = (Math.sin(decl) - Math.sin(alt) * Math.sin(latR)) / (Math.cos(alt) * Math.cos(latR) || 1e-6);
        let azDeg = (Math.acos(Math.max(-1, Math.min(1, cosAz))) * 180) / Math.PI;
        if (ha > 0) azDeg = 360 - azDeg;
        const shadowDeg = (azDeg + 180) % 360;

        const c = cv.getContext("2d");
        const pal = getPalette();
        c.clearRect(0, 0, 320, 320);
        c.strokeStyle = pal.green; c.globalAlpha = 0.35; c.lineWidth = 2;
        c.beginPath(); c.arc(160, 160, 134, 0, Math.PI * 2); c.stroke();
        c.globalAlpha = 1;

        c.fillStyle = pal.gold; c.font = "800 14px Consolas, monospace"; c.textAlign = "center";
        c.fillText("N", 160, 22); c.fillText("S", 160, 310);
        c.fillText("E", 306, 165); c.fillText("W", 14, 165);

        // Schattenzeiger
        const shRad = ((shadowDeg - 90) * Math.PI) / 180;
        const shLen = altDeg > 0 ? Math.min(120, 36 + (90 - altDeg) * 0.9) : 90;
        c.strokeStyle = pal.cyan; c.lineWidth = 4; c.lineCap = "round";
        c.beginPath(); c.moveTo(160, 160);
        c.lineTo(160 + Math.cos(shRad) * shLen, 160 + Math.sin(shRad) * shLen);
        c.stroke();

        // Sonne auf dem Ring
        const sunRad = ((azDeg - 90) * Math.PI) / 180;
        const sx = 160 + Math.cos(sunRad) * 116;
        const sy = 160 + Math.sin(sunRad) * 116;
        c.fillStyle = altDeg > 0 ? pal.gold : pal.muted;
        c.beginPath(); c.arc(sx, sy, 9, 0, Math.PI * 2); c.fill();

        // Gnomon-Zentrum
        c.fillStyle = pal.green;
        c.beginPath(); c.arc(160, 160, 6, 0, Math.PI * 2); c.fill();

        root.querySelector("#sun-alt").textContent = `${altDeg.toFixed(1)}° ${altDeg > 0 ? "☀" : "☾"}`;
        root.querySelector("#sun-az").textContent = `${azDeg.toFixed(1)}°`;
        root.querySelector("#sun-sh").textContent = `${shadowDeg.toFixed(1)}°`;
      }
    },

    // #7 RÖMISCHE ANALOG-UHR
    {
      id: "roman_clock",
      icon: "🏛",
      cat: "clocks",
      world: 1,
      name: { de: "Römische Analog-Uhr", en: "Roman Analog Clock" },
      desc: {
        de: "Edles Neon-Zifferblatt mit römischen Ziffern (I–XII) und flüssigem Sekundenzeiger.",
        en: "Classic-futuristic neon dial with Roman numerals (I–XII) and smooth second hand."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "ROMAN ANALOG NEON DIAL" : "RÖMISCHE ANALOG-UHR"}</div>
            <span class="radar-badge" id="rom-text">XII : 0 : 0</span>
          </div>
          <div class="timer-center">
            <canvas id="rom-cv" width="320" height="320" style="width:100%;max-width:300px;height:auto;border-radius:50%;border:1px solid var(--border);background:radial-gradient(circle,#0d2219,#040a08)"></canvas>
          </div>
        `;
      },
      update(root) {
        const cv = root.querySelector("#rom-cv");
        if (!cv) return;
        const c = cv.getContext("2d");
        const pal = getPalette();
        const now = new Date();
        c.clearRect(0, 0, 320, 320);

        c.strokeStyle = pal.green; c.lineWidth = 2.5; c.globalAlpha = 0.5;
        c.beginPath(); c.arc(160, 160, 148, 0, Math.PI * 2); c.stroke();
        c.globalAlpha = 1;

        const romans = ["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
        c.fillStyle = pal.gold; c.font = "800 16px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          c.fillText(romans[i], 160 + Math.cos(a) * 124, 160 + Math.sin(a) * 124);
        }

        const s = now.getSeconds();
        const m = now.getMinutes() + s / 60;
        const h = (now.getHours() % 12) + m / 60;
        const hand = (frac, len, w, col) => {
          const a = frac * Math.PI * 2 - Math.PI / 2;
          c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round";
          c.beginPath(); c.moveTo(160, 160);
          c.lineTo(160 + Math.cos(a) * len, 160 + Math.sin(a) * len);
          c.stroke();
        };
        hand(h / 12, 72, 5.5, pal.green);
        hand(m / 60, 100, 3.5, pal.cyan);
        hand(s / 60, 112, 1.8, pal.gold);
        c.fillStyle = pal.gold; c.beginPath(); c.arc(160, 160, 5, 0, Math.PI * 2); c.fill();

        const h24 = now.getHours();
        root.querySelector("#rom-text").textContent = `${toRomanSmall(h24)} : ${toRomanSmall(now.getMinutes())} : ${toRomanSmall(s)}`;
      }
    },

    // #8 UNIX-EPOCH-MONITOR
    {
      id: "unix_epoch",
      icon: "💻",
      cat: "clocks",
      world: 1,
      name: { de: "Unix-Epoch-Monitor", en: "Unix Epoch Monitor" },
      desc: {
        de: "Live-Unix-Zeitstempel seit 1970, Countdown bis zum Jahr-2038-Überlauf & Konverter.",
        en: "Live Unix timestamp since 1970, Year-2038 32-bit overflow countdown & converter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "UNIX EPOCH MONITOR & Y2K38 COUNTDOWN" : "UNIX-EPOCH-MONITOR & JAHR-2038-COUNTDOWN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight">
              <div class="yc-kicker">${isEn ? "UNIX SECONDS (SINCE 1970)" : "UNIX-SEKUNDEN (SEIT 1970)"}</div>
              <div class="yc-big" id="ux-sec">0</div>
            </div>
            <div class="yc-card">
              <div class="yc-kicker">${isEn ? "UNTIL 32-BIT OVERFLOW (2038)" : "BIS 32-BIT-ÜBERLAUF (2038)"}</div>
              <div class="yc-big" id="ux-2038" style="font-size:clamp(16px,2.4vw,24px)">–</div>
            </div>
          </div>
          <div class="yc-progress-box" style="margin-bottom:10px">
            <div class="tb-head"><span class="tb-name">1970 → 2038 (2.147.483.647 s)</span><span class="tb-pct" id="ux-pct">0 %</span></div>
            <div class="progress-track"><div class="progress-fill" id="ux-bar"></div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "UNIX TIMESTAMP → DATE" : "UNIX-TIMESTAMP → DATUM"}</div>
            <div class="oracle-row">
              <input type="text" id="ux-in" class="field-input" inputmode="numeric" value="2147483647">
              <span class="radar-badge" id="ux-out">–</span>
            </div>
          </div>
        `;
        const inp = root.querySelector("#ux-in");
        const conv = () => {
          const v = Number(inp.value.replace(/[.,\s_]/g, ""));
          root.querySelector("#ux-out").textContent = Number.isFinite(v) ? ctx.fmtDate(v * 1000) : "–";
        };
        inp.addEventListener("input", conv);
        conv();
      },
      update(root, ctx) {
        const sec = Math.floor(Date.now() / 1000);
        const max32 = 2147483647;
        const rem = Math.max(0, max32 - sec);
        const pct = Math.min(100, (sec / max32) * 100);
        const sEl = root.querySelector("#ux-sec");
        if (!sEl) return;
        sEl.textContent = ctx.fmtNum(sec);
        root.querySelector("#ux-2038").textContent = ctx.fmtDur(BigInt(rem));
        root.querySelector("#ux-pct").textContent = pct.toFixed(4) + " %";
        root.querySelector("#ux-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #9 KOSMISCHER KALENDER (CARL SAGAN)
    {
      id: "cosmic_cal",
      icon: "🌌",
      cat: "clocks",
      world: 1,
      name: { de: "Kosmischer Kalender", en: "Cosmic Calendar" },
      desc: {
        de: "13,8 Mrd. Jahre Universum auf 1 Jahr gepresst (1 kosmische Sekunde = 438 Jahre).",
        en: "13.8 billion years compressed into 1 calendar year (1 cosmic second = 438 years)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const events = [
          { d: isEn ? "Jan 1 · 00:00" : "1. Jan. · 00:00", t: isEn ? "Big Bang (13.8B yrs ago)" : "Urknall (vor 13,8 Mrd. Jahren)" },
          { d: isEn ? "Mar 15" : "15. März", t: isEn ? "Milky Way forms" : "Entstehung der Milchstraße" },
          { d: isEn ? "Sep 2" : "2. Sept.", t: isEn ? "Sun & Earth form" : "Entstehung von Sonne & Erde" },
          { d: isEn ? "Dec 25" : "25. Dez.", t: isEn ? "Dinosaurs appear" : "Zeitalter der Dinosaurier" },
          { d: isEn ? "Dec 31 · 23:52" : "31. Dez. · 23:52", t: isEn ? "Modern Humans (Homo sapiens)" : "Moderner Mensch (Homo sapiens)" },
          { d: isEn ? "Dec 31 · 23:59:59" : "31. Dez. · 23:59:59", t: isEn ? "Columbus to Today (last 1 second!)" : "Kolumbus bis heute (die letzte 1 Sekunde!)" }
        ];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "CARL SAGAN'S COSMIC CALENDAR (1 YEAR = 13.8B YEARS)" : "KOSMISCHER KALENDER NACH CARL SAGAN (1 JAHR = 13,8 MRD. JAHRE)"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "YOUR NEON CHRONOS COUNTER IN COSMIC TIME" : "DEIN NEON-CHRONOS-ZÄHLER IN KOSMISCHER ZEIT"}</div>
            <div class="yc-big" id="cc-val" style="font-size:clamp(18px,3vw,28px)">0 ns</div>
            <div class="mod-card-desc" style="margin-top:4px">${isEn ? "1 cosmic second = 437.5 real years" : "1 kosmische Sekunde = 437,5 echte Jahre"}</div>
          </div>
          <div class="timeline-list" id="cc-list"></div>
        `;
        const list = root.querySelector("#cc-list");
        for (const ev of events) {
          const item = document.createElement("div");
          item.className = "tl-item gold";
          item.innerHTML = `<div class="tl-meta">${ev.d}</div><div class="tl-title">${ev.t}</div>`;
          list.appendChild(item);
        }
      },
      update(root, ctx) {
        const el = root.querySelector("#cc-val");
        if (!el) return;
        // 13.8e9 Jahre = 4.3549e17 real sec -> 1 Jahr = 31536000 cosmic sec -> Faktor = 7.2414e-11
        const realSec = Number(NC.state.count);
        const cosmicNs = realSec * 0.072414;
        el.textContent = cosmicNs >= 1000
          ? `${(cosmicNs / 1000).toLocaleString(ctx.loc(), { maximumFractionDigits: 3 })} µs`
          : `${cosmicNs.toLocaleString(ctx.loc(), { maximumFractionDigits: 3 })} ns`;
      }
    },

    // #10 MAYA-LANGZÄHLUNG & JULIANISCHES DATUM
    {
      id: "maya_julian",
      icon: "🗿",
      cat: "clocks",
      world: 1,
      name: { de: "Maya- & Julian-Datum", en: "Maya & Julian Date" },
      desc: {
        de: "Astronomisches Julianisches Datum (JD/MJD) und Maya-Langzählung (Baktun–Kin) live.",
        en: "Live astronomical Julian Date (JD/MJD) and Maya Long Count (Baktun–Kin)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "MAYA LONG COUNT & ASTRONOMICAL JULIAN DATE" : "MAYA-LANGZÄHLUNG & ASTRONOMISCHES JULIANISCHES DATUM"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight">
              <div class="yc-kicker">${isEn ? "MAYA LONG COUNT (GMT 584283)" : "MAYA-LANGZÄHLUNG (BAKTUN.KATUN.TUN.UINAL.KIN)"}</div>
              <div class="yc-big" id="mj-maya">13.0.0.0.0</div>
              <div class="mod-card-desc" id="mj-tzolkin" style="margin-top:5px"></div>
            </div>
            <div class="yc-card">
              <div class="yc-kicker">${isEn ? "JULIAN DATE (JD)" : "JULIANISCHES DATUM (JD)"}</div>
              <div class="yc-big" id="mj-jd" style="font-size:clamp(18px,2.8vw,28px)">2460000.00000</div>
              <div class="mod-card-desc" id="mj-mjd" style="margin-top:5px"></div>
            </div>
          </div>
        `;
      },
      update(root) {
        const nowMs = Date.now();
        const jd = nowMs / 86400000 + 2440587.5;
        const mjd = jd - 2400000.5;
        const jdn = Math.floor(jd + 0.5);
        const mayaDays = Math.max(0, jdn - 584283);
        const baktun = Math.floor(mayaDays / 144000);
        const rem1 = mayaDays % 144000;
        const katun = Math.floor(rem1 / 7200);
        const rem2 = rem1 % 7200;
        const tun = Math.floor(rem2 / 360);
        const rem3 = rem2 % 360;
        const uinal = Math.floor(rem3 / 20);
        const kin = rem3 % 20;

        const tzNames = ["Imix","Ik","Akbal","Kan","Chicchan","Cimi","Manik","Lamat","Muluc","Oc","Chuen","Eb","Ben","Ix","Men","Cib","Caban","Etznab","Cauac","Ahau"];
        const tzNum = ((mayaDays + 3) % 13) + 1;
        const tzDay = tzNames[(mayaDays + 19) % 20];

        const mEl = root.querySelector("#mj-maya");
        if (!mEl) return;
        mEl.textContent = `${baktun}.${katun}.${tun}.${uinal}.${kin}`;
        root.querySelector("#mj-tzolkin").textContent = `Tzolkin: ${tzNum} ${tzDay}`;
        root.querySelector("#mj-jd").textContent = jd.toFixed(5);
        root.querySelector("#mj-mjd").textContent = `MJD: ${mjd.toFixed(5)}`;
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
