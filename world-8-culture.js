/* ==========================================================================
   NEON CHRONOS – Welt 8 (Paket 9): Geschichte, Kultur & Kurioses (#71–#80)
   100 % lokal, DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78"
    };
  }

  // Gaußsche Osterformel (exaktes Ostersonntags-Datum für jedes Jahr)
  function getEasterDate(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, month, day, 0, 0, 0);
  }

  const ALMANAC = [
    { m: 0,  de: ["Januar · 1970: Start der Unix-Epoche (01.01.1970 00:00 UTC)", "Am 1. Januar 1970 begann die Computer-Zeitrechnung, die bis heute Milliarden Systeme steuert."], en: ["January · 1970: Dawn of the Unix Epoch (Jan 1, 1970 UTC)", "Modern computing's master clock began ticking on January 1, 1970."] },
    { m: 1,  de: ["Februar · 1582: Einführung des Gregorianischen Kalenders", "Papst Gregor XIII. reformierte die Schaltjahr-Regel, damit der Frühling stabil bleibt."], en: ["February · 1582: Gregorian Calendar Reform", "Pope Gregory XIII introduced the modern leap-year rule to keep seasons aligned."] },
    { m: 2,  de: ["März · 1916: Erste Sommerzeit-Einführung in Europa", "Uhren wurden erstmals offiziell um eine Stunde vorgestellt, um Tageslicht zu nutzen."], en: ["March · 1916: First Daylight Saving Time in Europe", "Clocks were officially sprung forward by one hour for the first time."] },
    { m: 3,  de: ["April · 1961: Juri Gagarin umrundet die Erde (108 Minuten)", "Der erste Raumflug der Menschheit dauerte exakt 6.480 Sekunden."], en: ["April · 1961: Yuri Gagarin Orbits Earth (108 Minutes)", "Humanity's first orbital spaceflight lasted exactly 6,480 seconds."] },
    { m: 4,  de: ["Mai · 1941: Konrad Zuse stellt den Z3 vor", "Der erste vollautomatische, frei programmierbare Rechner der Welt – Taktfrequenz: ~5 Hz!"], en: ["May · 1941: Konrad Zuse Unveils the Z3", "The world's first programmable electromechanical computer, ticking at ~5 Hz!"] },
    { m: 5,  de: ["Juni · 1955: Erste Cäsium-Atomuhr (Caesium I)", "Louis Essen baute in Großbritannien die erste genaue Atomuhr – Basis unserer modernen Sekunde."], en: ["June · 1955: First Cesium Atomic Clock (Caesium I)", "Louis Essen built the first accurate atomic clock, revolutionizing timekeeping."] },
    { m: 6,  de: ["Juli · 1969: Apollo 11 landet auf dem Mond", "Am 20. Juli 1969 um 20:17 UTC setzt der Adler im Meer der Ruhe auf."], en: ["July · 1969: Apollo 11 Lands on the Moon", "On July 20, 1969 at 20:17 UTC, Eagle touched down on the Sea of Tranquility."] },
    { m: 7,  de: ["August · 1977: Start der Raumsonde Voyager 2", "Seit fast 50 Jahren sendet sie Daten aus dem tiefsten interstellaren Raum."], en: ["August · 1977: Launch of Voyager 2", "Still transmitting data after nearly half a century in interstellar space."] },
    { m: 8,  de: ["September · 1752: 11 Tage verschwinden in Großbritannien", "Beim Wechsel zum Gregorianischen Kalender folgte auf den 2. September direkt der 14. September."], en: ["September · 1752: 11 Days Vanish in Britain", "Switching to the Gregorian calendar, Sept 2 was followed directly by Sept 14."] },
    { m: 9,  de: ["Oktober · 1884: Festlegung des Nullmeridians von Greenwich", "Die Internationale Meridian-Konferenz erschuf unsere 24 weltweiten Zeitzonen."], en: ["October · 1884: Greenwich Prime Meridian Established", "The International Meridian Conference created our modern 24 global time zones."] },
    { m: 10, de: ["November · 1915: Einstein vollendet die Allgemeine Relativitätstheorie", "Zeit ist nicht überall gleich schnell – Gravitation krümmt Raum und Zeit!"], en: ["November · 1915: Einstein Completes General Relativity", "Time is not absolute – gravity curves spacetime itself!"] },
    { m: 11, de: ["Dezember · 1967: Moderne Definition der SI-Sekunde", "1 Sekunde = exakt 9.192.631.770 Schwingungen des Cäsium-133-Atoms!"], en: ["December · 1967: Modern Atomic Definition of the Second", "1 second = exactly 9,192,631,770 oscillations of a Cesium-133 atom!"] }
  ];

  const QUOTES = [
    { a: "Albert Einstein", de: "Die Unterscheidung zwischen Vergangenheit, Gegenwart und Zukunft ist nur eine hartnäckige Illusion.", en: "The distinction between past, present and future is only a stubbornly persistent illusion." },
    { a: "Seneca", de: "Es ist nicht wenig Zeit, die wir haben, sondern es ist viel Zeit, die wir nicht nutzen.", en: "It is not that we have a short time to live, but that we waste much of it." },
    { a: "Stephen Hawking", de: "Die Zeit hat mindestens drei Pfeile: den thermodynamischen, den psychologischen und den kosmologischen.", en: "Time has at least three arrows: thermodynamic, psychological, and cosmological." },
    { a: "Michael Ende (Momo)", de: "Zeit ist Leben. Und das Leben wohnt im Herzen.", en: "Time is life. And life resides in the heart." },
    { a: "Douglas Adams", de: "Zeit ist eine Illusion. Mittagszeit erst recht.", en: "Time is an illusion. Lunchtime doubly so." },
    { a: "Benjamin Franklin", de: "Verlorene Zeit wird niemals wiedergefunden.", en: "Lost time is never found again." },
    { a: "Immanuel Kant", de: "Die Zeit ist nichts anderes als die Form des inneren Sinnes.", en: "Time is nothing other than the form of inner sense." },
    { a: "Konfuzius", de: "Es spielt keine Rolle, wie langsam du gehst, solange du nicht stehen bleibst.", en: "It does not matter how slowly you go as long as you do not stop." }
  ];

  // ====================
  // REGISTRIERUNG WELT 8 (#71–#80)
  // ====================
  NC.ext.registerWorld([
    // #71 HEUTE IN DER GESCHICHTE (ALMANACH)
    {
      id: "today_history",
      icon: "🗞",
      cat: "culture",
      world: 8,
      name: { de: "Zeit-Almanach (Monate)", en: "Time History Almanac" },
      desc: {
        de: "Offline-Almanach mit historischen Meilensteinen der Zeitmessung, Technik & Raumfahrt.",
        en: "Offline almanac of historic milestones in timekeeping, computing & space exploration."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._almIdx = new Date().getMonth();
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "HISTORY OF TIME & TECH ALMANAC" : "ZEIT- & TECHNIK-ALMANACH (12 MONATE)"}</div>
            <div class="controls-group">
              <button type="button" id="alm-prev" class="slot-mini-btn">←</button>
              <button type="button" id="alm-next" class="slot-mini-btn">→</button>
            </div>
          </div>
          <div class="yc-card highlight">
            <div class="yc-kicker" id="alm-k">–</div>
            <div class="mod-card-title" id="alm-t" style="margin-top:6px;font-size:16px">–</div>
            <div class="mod-card-desc" id="alm-d" style="margin-top:8px;color:var(--words)">–</div>
          </div>
        `;
        const render = () => {
          const item = ALMANAC[root._almIdx];
          const pair = isEn ? item.en : item.de;
          root.querySelector("#alm-k").textContent = `${root._almIdx + 1} / 12`;
          root.querySelector("#alm-t").textContent = pair[0];
          root.querySelector("#alm-d").textContent = pair[1];
        };
        root.querySelector("#alm-prev").addEventListener("click", () => { root._almIdx = (root._almIdx + 11) % 12; render(); });
        root.querySelector("#alm-next").addEventListener("click", () => { root._almIdx = (root._almIdx + 1) % 12; render(); });
        render();
      }
    },

    // #72 LEBENS-KALENDER (MEMENTO MORI IN WOCHEN)
    {
      id: "memento_mori",
      icon: "▦",
      cat: "culture",
      world: 8,
      name: { de: "Lebens-Kalender (Wochen)", en: "Life in Weeks Calendar" },
      desc: {
        de: "90 Jahre als 4.680 kleine Wochen-Kästchen: gelebte vs. offene Wochen auf einen Blick.",
        en: "90 years displayed as 4,680 tiny week squares: lived vs. future weeks at a glance."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const defaultYr = NC.state.meta.birthDate ? Number(NC.state.meta.birthDate.slice(0, 4)) : 1990;
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIFE IN WEEKS (90 YEARS = 4,680 WEEKS)" : "LEBENS-KALENDER (90 JAHRE = 4.680 WOCHEN)"}</div>
            <label class="custom-color-wrap">${isEn ? "Birth year:" : "Geburtsjahr:"}
              <input type="number" id="mm-yr" class="field-input pomo-num" min="1925" max="2025" value="${defaultYr || 1990}">
            </label>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:8px">
            <canvas id="mm-cv" width="624" height="360" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="radar-bar" style="margin-top:0">
            <span id="mm-lived">–</span>
            <span id="mm-left">–</span>
          </div>
        `;
        const draw = () => {
          const yr = Math.max(1925, Math.min(2025, Number(root.querySelector("#mm-yr").value) || 1990));
          const birthMs = new Date(yr, 0, 1).getTime();
          const livedWeeks = Math.max(0, Math.min(4680, Math.floor((Date.now() - birthMs) / (7 * 86400000))));
          const cv = root.querySelector("#mm-cv"), c = cv.getContext("2d"), pal = getPalette();
          c.fillStyle = "#030908"; c.fillRect(0, 0, cv.width, cv.height);
          const cw = 12, ch = 4;
          for (let y = 0; y < 90; y++) {
            for (let w = 0; w < 52; w++) {
              const idx = y * 52 + w;
              c.fillStyle = idx < livedWeeks ? pal.green : (idx === livedWeeks ? pal.gold : "rgba(255,255,255,0.09)");
              c.fillRect(w * cw + 2, y * ch + 1, cw - 3, ch - 1);
            }
          }
          const pct = ((livedWeeks / 4680) * 100).toFixed(1);
          root.querySelector("#mm-lived").textContent = `${isEn ? "Lived" : "Gelebt"}: ${ctx.fmtNum(livedWeeks)} ${isEn ? "weeks" : "Wochen"} (${pct} %)`;
          root.querySelector("#mm-left").textContent = `${isEn ? "Remaining (to 90)" : "Bis 90 Jahre"}: ${ctx.fmtNum(4680 - livedWeeks)} ${isEn ? "weeks" : "Wochen"}`;
        };
        root.querySelector("#mm-yr").addEventListener("input", draw);
        draw();
      }
    },

    // #73 JAHRZEHNT-, JAHRHUNDERT- & JAHRTAUSEND-UHR
    {
      id: "century_clock",
      icon: "🏛",
      cat: "culture",
      world: 8,
      name: { de: "Jahrhundert- & Jahrtausend-Uhr", en: "Century & Millennium Bar" },
      desc: {
        de: "Live-Fortschrittsbalken für die 2020er, das 21. Jahrhundert & das 3. Jahrtausend.",
        en: "Live progress bars for the 2020s decade, 21st century & 3rd millennium."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DECADE, CENTURY & MILLENNIUM PROGRESS" : "JAHRZEHNT-, JAHRHUNDERT- & JAHRTAUSEND-UHR"}</div></div>
          <div class="tb-list" id="cen-list"></div>
        `;
      },
      update(root, ctx) {
        const host = root.querySelector("#cen-list");
        if (!host) return;
        const isEn = ctx.lang() === "en";
        const now = Date.now();
        const spans = [
          { n: isEn ? "2020s DECADE (2020–2029)" : "JAHRZEHNT 2020er (2020–2029)", a: Date.UTC(2020,0,1), b: Date.UTC(2030,0,1) },
          { n: isEn ? "21ST CENTURY (2001–2100)" : "21. JAHRHUNDERT (2001–2100)", a: Date.UTC(2001,0,1), b: Date.UTC(2101,0,1) },
          { n: isEn ? "3RD MILLENNIUM (2001–3000)" : "3. JAHRTAUSEND (2001–3000)", a: Date.UTC(2001,0,1), b: Date.UTC(3001,0,1) }
        ];
        host.textContent = "";
        for (const sp of spans) {
          const pct = Math.max(0, Math.min(100, ((now - sp.a) / (sp.b - sp.a)) * 100));
          const row = document.createElement("div");
          row.className = "tb-row";
          row.innerHTML = `
            <div class="tb-head"><span class="tb-name">${sp.n}</span><span class="tb-pct">${pct.toFixed(6)} %</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct.toFixed(3)}%"></div></div>
          `;
          host.appendChild(row);
        }
      }
    },

    // #74 TIER- & NATUR-ZEITSPIEGEL
    {
      id: "nature_time",
      icon: "🐢",
      cat: "culture",
      world: 8,
      name: { de: "Tier- & Natur-Zeitspiegel", en: "Nature & Animal Time" },
      desc: {
        de: "Dein Zählerstand in Hundejahren, Eintagsfliegen-Leben, Kolibri-Flügelschlägen & Schildkröten-Zeit.",
        en: "Your counter in dog years, mayfly lifespans, hummingbird wingbeats & giant tortoise time."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "YOUR SECONDS IN NATURE'S TIME" : "DEINE SEKUNDEN IM ZEITMASS DER NATUR"}</div></div><div class="stats-grid" id="nt-grid"></div>`;
      },
      update(root, ctx) {
        const grid = root.querySelector("#nt-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const s = Number(NC.state.count);
        const items = [
          { k: isEn ? "HUMMINGBIRD WINGBEATS" : "KOLIBRI-FLÜGELSCHLÄGE", v: ctx.fmtNum(Math.floor(s * 50)) },
          { k: isEn ? "MAYFLY LIFESPANS (24h)" : "EINTAGSFLIEGEN-LEBEN", v: (s / 86400).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) },
          { k: isEn ? "DOG YEARS (×7)" : "HUNDE-JAHRE (×7)", v: ((s / 31536000) * 7).toLocaleString(ctx.loc(), { maximumFractionDigits: 4 }) },
          { k: isEn ? "BAMBOO GROWTH (90cm/d)" : "BAMBUS-WACHSTUM (CM)", v: ((s / 86400) * 90).toLocaleString(ctx.loc(), { maximumFractionDigits: 1 }) + " cm" },
          { k: isEn ? "GIANT TORTOISE LIFE %" : "RIESENSCHILDKRÖTE (150 J.)", v: ((s / (150 * 31536000)) * 100).toFixed(5) + " %" },
          { k: isEn ? "REDWOOD RINGS (3,000y)" : "MAMMUTBAUM-LEBEN %", v: ((s / (3000 * 31536000)) * 100).toFixed(6) + " %" }
        ];
        grid.textContent = "";
        for (const it of items) {
          const card = document.createElement("div");
          card.className = "stat-card";
          card.innerHTML = `<div class="stat-kicker">${it.k}</div><div class="stat-value" style="font-size:15px">${it.v}</div>`;
          grid.appendChild(card);
        }
      }
    },

    // #75 MUSIK- & FILM-ÄQUIVALENT
    {
      id: "media_equiv",
      icon: "🎬",
      cat: "culture",
      world: 8,
      name: { de: "Musik- & Film-Äquivalent", en: "Music & Movie Time" },
      desc: {
        de: "Wie oft seit deinem Start ein Pop-Song, Beethovens 9. Sinfonie oder ein Spielfilm lief.",
        en: "How many pop songs, Beethoven's 9th symphonies or movies fit into your counter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "YOUR COUNTER IN MUSIC & CINEMA" : "DEIN ZÄHLER IN MUSIK, KINO & SPORT"}</div></div><div class="stats-grid" id="me-grid"></div>`;
      },
      update(root, ctx) {
        const grid = root.querySelector("#me-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const s = Number(NC.state.count);
        const items = [
          { k: isEn ? "3-MIN POP SONGS" : "3-MIN.-POP-SONGS", v: (s / 180).toLocaleString(ctx.loc(), { maximumFractionDigits: 1 }) },
          { k: isEn ? "BEETHOVEN'S 9TH (70m)" : "BEETHOVENS 9. (70m)", v: (s / 4200).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) },
          { k: isEn ? "FOOTBALL MATCHES (90m)" : "FUSSBALLSPIELE (90m)", v: (s / 5400).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) },
          { k: isEn ? "FEATURE FILMS (120m)" : "SPIELFILME (120m)", v: (s / 7200).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) },
          { k: isEn ? "LOTR EXTENDED (682m)" : "HERR DER RINGE (682m)", v: (s / 40920).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) },
          { k: isEn ? "24H LE MANS RACES" : "24h-RENNEN LE MANS", v: (s / 86400).toLocaleString(ctx.loc(), { maximumFractionDigits: 2 }) }
        ];
        grid.textContent = "";
        for (const it of items) {
          const card = document.createElement("div");
          card.className = "stat-card";
          card.innerHTML = `<div class="stat-kicker">${it.k}</div><div class="stat-value" style="font-size:16px">${it.v}×</div>`;
          grid.appendChild(card);
        }
      }
    },

    // #76 WELTWEITE FEIERTAGS-COUNTDOWNS
    {
      id: "holiday_wall",
      icon: "🎉",
      cat: "culture",
      world: 8,
      name: { de: "Feiertags-Countdowns", en: "Holiday Countdowns" },
      desc: {
        de: "Live-Countdowns zu Pi-Day, Ostern (Gauß-Formel), Programmierertag, Halloween & Weihnachten.",
        en: "Live countdowns to Pi Day, Easter (Gauss formula), Programmers' Day, Halloween & Christmas."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "GLOBAL & GEEK HOLIDAY COUNTDOWNS" : "FEIERTAGS- & GEEK-EVENT-COUNTDOWNS"}</div></div><div class="stats-grid" id="hw-grid"></div>`;
      },
      update(root, ctx) {
        const grid = root.querySelector("#hw-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const now = new Date(), y = now.getFullYear();
        const nextFixed = (m, d) => {
          let dt = new Date(y, m, d, 0, 0, 0);
          if (dt.getTime() <= now.getTime()) dt = new Date(y + 1, m, d, 0, 0, 0);
          return dt;
        };
        let easter = getEasterDate(y);
        if (easter.getTime() <= now.getTime()) easter = getEasterDate(y + 1);
        let progDay = new Date(y, 0, 256, 0, 0, 0);
        if (progDay.getTime() <= now.getTime()) progDay = new Date(y + 1, 0, 256, 0, 0, 0);

        const events = [
          { n: "π Pi-Day (14.03.)", dt: nextFixed(2, 14) },
          { n: isEn ? "🐣 Easter Sunday" : "🐣 Ostersonntag", dt: easter },
          { n: isEn ? "💻 Programmers' Day (#256)" : "💻 Programmierertag (#256)", dt: progDay },
          { n: "🎃 Halloween (31.10.)", dt: nextFixed(9, 31) },
          { n: isEn ? "🎄 Christmas (24.12.)" : "🎄 Heiligabend (24.12.)", dt: nextFixed(11, 24) },
          { n: isEn ? "🎆 New Year's Day" : "🎆 Neujahr (01.01.)", dt: nextFixed(0, 1) }
        ];
        grid.textContent = "";
        for (const ev of events) {
          const rem = BigInt(Math.max(0, Math.floor((ev.dt.getTime() - now.getTime()) / 1000)));
          const card = document.createElement("div");
          card.className = "stat-card";
          card.innerHTML = `<div class="stat-kicker">${ev.n}</div><div class="stat-value" style="font-size:15px">${ctx.fmtNum(rem)} ${isEn ? "sec" : "Sek."}</div><div class="stat-sub">${ctx.fmtDur(rem)} · ${ev.dt.toLocaleDateString(ctx.loc())}</div>`;
          grid.appendChild(card);
        }
      }
    },

    // #77 ZEIT-ZITATE-BIBLIOTHEK
    {
      id: "time_quotes",
      icon: "💬",
      cat: "culture",
      world: 8,
      name: { de: "Zeit-Zitate-Archiv", en: "Quotes on Time" },
      desc: {
        de: "Kuratierte Sammlung berühmter Zeit-Zitate (Einstein, Seneca, Hawking, Momo …) + Zitat der Stunde.",
        en: "Curated library of famous quotes about time (Einstein, Seneca, Hawking …) + Quote of the Hour."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const hrIdx = new Date().getHours() % QUOTES.length;
        const qh = QUOTES[hrIdx];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "FAMOUS QUOTES ON TIME" : "BERÜHMTE ZITATE ÜBER DIE ZEIT"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "QUOTE OF THE HOUR" : "ZITAT DER STUNDE"}</div>
            <div class="mod-card-title" style="margin-top:6px;font-size:15px">„${isEn ? qh.en : qh.de}“</div>
            <div class="mod-card-desc" style="margin-top:5px;color:var(--gold)">— ${qh.a}</div>
          </div>
          <div class="capsule-list" id="tq-list"></div>
        `;
        const list = root.querySelector("#tq-list");
        for (const q of QUOTES) {
          const item = document.createElement("div");
          item.className = "capsule-item";
          item.innerHTML = `<div class="capsule-main"><div class="capsule-note">„${isEn ? q.en : q.de}“</div><div class="capsule-sub">— ${q.a}</div></div>`;
          list.appendChild(item);
        }
      }
    },

    // #78 HISTORISCHE & KURIOSE ZEITMASSE
    {
      id: "old_time_units",
      icon: "⚖",
      cat: "culture",
      world: 8,
      name: { de: "Historische Zeitmaße", en: "Historical Time Units" },
      desc: {
        de: "Rechnet deinen Zähler in Jiffies, mittelalterliche Momente (90s), Fortnights & Olympiaden um.",
        en: "Converts your counter into Jiffies, medieval Moments (90s), Fortnights & Olympiads."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "HISTORICAL & QUIRKY UNITS OF TIME" : "HISTORISCHE & KURIOSE ZEITMASSE"}</div></div><div class="stats-grid" id="otu-grid"></div>`;
      },
      update(root, ctx) {
        const grid = root.querySelector("#otu-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const s = Number(NC.state.count);
        const items = [
          { k: "JIFFIES (1/60 s)", v: ctx.fmtNum(s * 60), sub: isEn ? "60 Hz computing tick" : "60-Hz-Computer-Takt" },
          { k: isEn ? "MOMENTS (90 s)" : "MOMENTE (90 s)", v: (s / 90).toLocaleString(ctx.loc(), { maximumFractionDigits: 1 }), sub: isEn ? "Medieval English hour/40" : "Mittelalterl. 1/40 Stunde" },
          { k: "FORTNIGHTS (14 d)", v: (s / 1209600).toLocaleString(ctx.loc(), { maximumFractionDigits: 3 }), sub: isEn ? "Fourteen nights" : "Vierzehn Nächte" },
          { k: isEn ? "QUARTERS (15m)" : "VIERTELSTUNDEN", v: (s / 900).toLocaleString(ctx.loc(), { maximumFractionDigits: 1 }), sub: "900 s" },
          { k: isEn ? "OLYMPIADS (4y)" : "OLYMPIADEN (4 J.)", v: (s / (4 * 31536000)).toLocaleString(ctx.loc(), { maximumFractionDigits: 5 }), sub: isEn ? "Ancient Greek 4-yr cycle" : "Antiker 4-Jahres-Zyklus" },
          { k: "LUSTRA (5 J.)", v: (s / (5 * 31536000)).toLocaleString(ctx.loc(), { maximumFractionDigits: 5 }), sub: isEn ? "Roman 5-yr census period" : "Römische 5-Jahres-Periode" }
        ];
        grid.textContent = "";
        for (const it of items) {
          const card = document.createElement("div");
          card.className = "stat-card";
          card.innerHTML = `<div class="stat-kicker">${it.k}</div><div class="stat-value" style="font-size:15px">${it.v}</div><div class="stat-sub">${it.sub}</div>`;
          grid.appendChild(card);
        }
      }
    },

    // #79 GENERATIONEN- & VOLLMOND-RECHNER
    {
      id: "gen_calc",
      icon: "🧬",
      cat: "culture",
      world: 8,
      name: { de: "Generationen & Vollmonde", en: "Generations & Full Moons" },
      desc: {
        de: "Wie viele Generationen, Vollmonde, Jahreszeiten & Herzschläge zwischen zwei Daten liegen.",
        en: "How many generations, full moons, seasons & heartbeats span between any two dates."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const d1Def = NC.state.meta.birthDate ? NC.state.meta.birthDate.slice(0, 10) : "1973-09-28";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GENERATIONS & FULL MOONS BETWEEN DATES" : "GENERATIONEN-, VOLLMOND- & HERZSCHLAG-RECHNER"}</div></div>
          <div class="drawer-row" style="margin-bottom:10px;justify-content:flex-start">
            <input type="date" id="gc-d1" class="field-input" value="${d1Def}" style="max-width:170px">
            <span>→</span>
            <input type="date" id="gc-d2" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:170px">
          </div>
          <div class="stats-grid" id="gc-grid"></div>
        `;
        const calc = () => {
          const a = new Date(root.querySelector("#gc-d1").value + "T12:00:00").getTime();
          const b = new Date(root.querySelector("#gc-d2").value + "T12:00:00").getTime();
          if (!Number.isFinite(a) || !Number.isFinite(b)) return;
          const days = Math.abs(b - a) / 86400000;
          const yrs = days / 365.2425;
          const items = [
            { k: isEn ? "YEARS" : "JAHRE", v: yrs.toFixed(2) },
            { k: isEn ? "GENERATIONS (25y)" : "GENERATIONEN (25 J.)", v: (yrs / 25).toFixed(2) },
            { k: isEn ? "FULL MOONS" : "VOLLMONDE", v: ctx.fmtNum(Math.floor(days / 29.53059)) },
            { k: isEn ? "SEASONS" : "JAHRESZEITEN", v: ctx.fmtNum(Math.floor(yrs * 4)) },
            { k: isEn ? "EST. HEARTBEATS" : "CA. HERZSCHLÄGE", v: ctx.fmtNum(Math.floor(days * 100800)) },
            { k: isEn ? "EARTH ORBITS" : "SONNEN-UMLÄUFE", v: yrs.toFixed(3) }
          ];
          const g = root.querySelector("#gc-grid");
          g.textContent = "";
          for (const it of items) {
            const c = document.createElement("div"); c.className = "stat-card";
            c.innerHTML = `<div class="stat-kicker">${it.k}</div><div class="stat-value" style="font-size:15px">${it.v}</div>`;
            g.appendChild(c);
          }
        };
        root.querySelector("#gc-d1").addEventListener("input", calc);
        root.querySelector("#gc-d2").addEventListener("input", calc);
        calc();
      }
    },

    // #80 ZEIT-PARADOXIEN INTERAKTIV
    {
      id: "time_paradoxes",
      icon: "♾",
      cat: "culture",
      world: 8,
      name: { de: "Zeit-Paradoxien", en: "Time Paradoxes" },
      desc: {
        de: "Anschauliche Karten zu Zwillingsparadoxon, Zenons Pfeil, Bootstrap & Blockuniversum.",
        en: "Interactive cards explaining the Twin Paradox, Zeno's Arrow, Bootstrap & Block Universe."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const cards = [
          { t: isEn ? "Twin Paradox (Einstein)" : "Zwillingsparadoxon (Einstein)", d: isEn ? "A twin flying near light speed returns biologically younger than the twin who stayed on Earth – verified daily by atomic clocks!" : "Ein Zwilling, der nahe der Lichtgeschwindigkeit reist, kehrt biologisch jünger zurück als sein Zwilling auf der Erde – täglich bewiesen durch Atomuhren!" },
          { t: isEn ? "Zeno's Arrow Paradox" : "Zenons Pfeil-Paradoxon", d: isEn ? "At any single instant, a flying arrow occupies a fixed spot – so how does motion happen? Calculus resolved it via infinitesimal limits!" : "In jedem einzelnen unendlich kurzen Augenblick ruht ein fliegender Pfeil an einem Ort – wie entsteht dann Bewegung? Erst die Infinitesimalrechnung löste das Rätsel." },
          { t: isEn ? "Bootstrap Paradox" : "Bootstrap-Paradoxon", d: isEn ? "If you travel back and hand Beethoven his own 9th Symphony to copy, who actually composed the music?" : "Wenn du in die Vergangenheit reist und Beethoven seine eigene 9. Sinfonie zum Abschreiben gibst – wer hat die Musik dann eigentlich komponiert?" },
          { t: isEn ? "Grandfather Paradox" : "Großvater-Paradoxon", d: isEn ? "Changing the past to prevent your own time trip creates a logical contradiction – leading physicists to multiverse or self-consistency theories." : "Wer in der Vergangenheit seine eigene Zeitreise verhindert, erzeugt einen Widerspruch – Anlass für Multiversums- und Selbstkonsistenz-Theorien." },
          { t: isEn ? "The Block Universe" : "Das Blockuniversum", d: isEn ? "In Relativity, past, present and future all exist simultaneously like frames on a film reel – our consciousness merely plays them." : "In der Relativitätstheorie existieren Vergangenheit, Gegenwart und Zukunft gleichzeitig wie Bilder auf einer Filmrolle – unser Bewusstsein spielt sie nur ab." },
          { t: isEn ? "Arrow of Time (Entropy)" : "Der Pfeil der Zeit (Entropie)", d: isEn ? "Microscopic physics works forwards and backwards, yet a broken cup never reassembles – because disorder (entropy) always increases!" : "Physik-Gleichungen gelten vor- und rückwärts, doch eine zerbrochene Tasse setzt sich nie zusammen – weil die Entropie stets wächst." }
        ];
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "MIND-BENDING TIME PARADOXES" : "ZEIT-PARADOXIEN & GEDANKENEXPERIMENTE"}</div></div><div class="ext-card-grid" id="tp-cards"></div>`;
        const host = root.querySelector("#tp-cards");
        for (const c of cards) {
          const el = document.createElement("div");
          el.className = "ext-card";
          el.innerHTML = `<div class="mod-card-title">♾ ${c.t}</div><div class="mod-card-desc" style="color:var(--words)">${c.d}</div>`;
          host.appendChild(el);
        }
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
