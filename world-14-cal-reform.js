/* ==========================================================================
   NEON CHRONOS – Welt 14: 10 Moderne Kalenderreformen (#171–#180)
   ALLE mit eigener Live-Uhr / Echtzeit-Progression!
   100 % lokal, DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function getDOY(d) {
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d.getTime() - start.getTime()) / 86400000) + 1;
  }
  function localClock(d) { return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`; }
  function utcClock(d) { return `${pad2(d.getUTCHours())}:${pad2(d.getUTCMinutes())}:${pad2(d.getUTCSeconds())} UTC`; }

  NC.ext.registerWorld([
    // #171 THE WORLD CALENDAR (ELISABETH ACHELIS)
    {
      id: "cal_world_achelis",
      icon: "🌐",
      cat: "calendars",
      world: 14,
      name: { de: "Weltkalender (Achelis)", en: "The World Calendar" },
      desc: {
        de: "4 identische Quartale (31+30+30 Tage) + Worldsday (W) außerhalb der Woche + Live-Countdown.",
        en: "4 identical quarters (31+30+30 days) + off-week Worldsday (W) + live countdown."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "THE WORLD CALENDAR (ACHELIS) + WORLDSDAY COUNTDOWN" : "DER WELTKALENDER (ACHELIS) + WORLDSDAY-COUNTDOWN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "PERPETUAL WORLD DATE" : "EWIGES WELTKALENDER-DATUM"}</div><div class="yc-big" id="wca-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="wca-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · UNTIL WORLDSDAY" : "LIVE-UHR · BIS WORLDSDAY (W)"}</div><div class="yc-big" id="wca-clock">00:00:00</div><div class="mod-card-desc" id="wca-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Every year begins on Sunday, Jan 1. Every quarter has exactly 91 days (31+30+30) = 13 weeks." : "Jedes Jahr beginnt am Sonntag, 1. Januar. Alle 4 Quartale haben exakt 91 Tage (31+30+30) = 13 Wochen."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear(), leap = isLeap(y), doy = getDOY(now);
        const wdNames = isEn ? ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"] : ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
        const mNames = isEn ? ["January","February","March","April","May","June","July","August","September","October","November","December"] : ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
        let main, sub;
        if (leap && doy === 183) {
          main = `Leapyear Day (W) · ${y}`;
          sub = isEn ? "Off-week global holiday after June 30" : "Wochenfreier Welt-Schalttag nach dem 30. Juni";
        } else if (doy === (leap ? 366 : 365)) {
          main = `Worldsday (W) · ${y}`;
          sub = isEn ? "Off-week global New Year's Eve holiday" : "Wochenfreier globaler Jahres-Feiertag";
        } else {
          const adj = (leap && doy > 183) ? doy - 1 : doy;
          const q = Math.floor((adj - 1) / 91);
          const inQ = (adj - 1) % 91; // 0..90
          let mInQ, dInM;
          if (inQ < 31) { mInQ = 0; dInM = inQ + 1; }
          else if (inQ < 61) { mInQ = 1; dInM = inQ - 30; }
          else { mInQ = 2; dInM = inQ - 60; }
          const wd = wdNames[inQ % 7];
          main = `${wd}, ${dInM}. ${mNames[q * 3 + mInQ]} ${y}`;
          sub = `Q${q + 1} · ${isEn ? "Day" : "Tag"} ${inQ + 1}/91 (${isEn ? "Fixed Weekday!" : "Fester Wochentag!"})`;
        }
        const worldsday = new Date(y, 11, 31, 0, 0, 0);
        const remSec = Math.max(0, Math.floor((worldsday - now) / 1000));
        root.querySelector("#wca-main").textContent = main;
        root.querySelector("#wca-sub").textContent = sub;
        root.querySelector("#wca-clock").textContent = localClock(now);
        root.querySelector("#wca-cd").textContent = `${isEn ? "Until Worldsday:" : "Bis Worldsday:"} ${ctx.fmtDur(remSec)}`;
      }
    },

    // #172 HANKE-HENRY PERMANENT CALENDAR (30-30-31 + XTRA-WOCHE)
    {
      id: "cal_hanke_henry",
      icon: "📐",
      cat: "calendars",
      world: 14,
      name: { de: "Hanke-Henry-Kalender", en: "Hanke-Henry Permanent" },
      desc: {
        de: "Immer gleicher Wochentag (30+30+31 Quartale), Xtra-Schaltwoche statt Schalttag + UTC-Weltuhr.",
        en: "Same weekday every year (30+30+31 quarters), Xtra leap week instead of leap day + UTC clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "HANKE-HENRY PERMANENT CALENDAR + SINGLE GLOBAL UTC CLOCK" : "HANKE-HENRY-PERMANENTKALENDER + WELTWEITE UTC-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">HANKE-HENRY (30-30-31)</div><div class="yc-big" id="hh-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="hh-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "ONE WORLD TIME (NO TIME ZONES)" : "EINE WELTZEIT (OHNE ZEITZONEN)"}</div><div class="yc-big" id="hh-clock">00:00:00</div><div class="mod-card-desc" id="hh-wk" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Preserves the unbroken 7-day week by inserting a full 7-day 'Xtra' week every 5–6 years – and abolishes time zones!" : "Bewahrt die 7-Tage-Woche durch eine volle 'Xtra'-Schaltwoche alle 5–6 Jahre – und schafft alle Zeitzonen ab!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear(), doy = getDOY(now);
        const wdNames = isEn ? ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"] : ["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"];
        const mNames = isEn ? ["January","February","March","April","May","June","July","August","September","October","November","December"] : ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
        let main, sub;
        if (doy > 364) {
          main = `Xtra ${isEn ? "Day" : "Tag"} ${doy - 364} · ${y}`;
          sub = isEn ? "Mini-month Xtra (Leap Week)" : "Schaltwoche Xtra";
        } else {
          const q = Math.floor((doy - 1) / 91);
          const inQ = (doy - 1) % 91;
          let mInQ, dInM;
          if (inQ < 30) { mInQ = 0; dInM = inQ + 1; }
          else if (inQ < 60) { mInQ = 1; dInM = inQ - 29; }
          else { mInQ = 2; dInM = inQ - 59; }
          main = `${wdNames[inQ % 7]}, ${dInM}. ${mNames[q * 3 + mInQ]} ${y}`;
          sub = `Q${q + 1} · ${isEn ? "Week" : "Woche"} ${Math.floor((doy - 1) / 7) + 1}/52`;
        }
        root.querySelector("#hh-main").textContent = main;
        root.querySelector("#hh-sub").textContent = sub;
        root.querySelector("#hh-clock").textContent = utcClock(now);
        root.querySelector("#hh-wk").textContent = `${isEn ? "Local:" : "Lokal:"} ${localClock(now)} · ${isEn ? "Quarter Day" : "Quartalstag"} ${((doy - 1) % 91) + 1}/91`;
      }
    },

    // #173 SYMMETRY454-KALENDER (4-5-4 VOLLE WOCHEN)
    {
      id: "cal_symmetry454",
      icon: "🔷",
      cat: "calendars",
      world: 14,
      name: { de: "Symmetry454-Kalender", en: "Symmetry454 Calendar" },
      desc: {
        de: "Jeder Monat besteht aus exakt 4 oder 5 vollen Wochen (28-35-28) und startet immer montags + Live-Uhr!",
        en: "Every month has 4 or 5 full weeks (28-35-28) and always starts on Monday + live clock!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SYMMETRY454 CALENDAR (28-35-28 DAYS) + LIVE CLOCK" : "SYMMETRY454-KALENDER (28-35-28 TAGE) + LIVE-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">SYMMETRY454 (4-5-4 ${isEn ? "WEEKS" : "WOCHEN"})</div><div class="yc-big" id="s454-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="s454-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · WEEK PROGRESS" : "LIVE-UHR · WOCHEN-FORTSCHRITT"}</div><div class="yc-big" id="s454-clock">00:00:00</div><div class="mod-card-desc" id="s454-wk" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="s454-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear(), doy = Math.min(364, getDOY(now));
        const wdNames = isEn ? ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"] : ["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"];
        const mNames = isEn ? ["January","February","March","April","May","June","July","August","September","October","November","December"] : ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
        const q = Math.floor((doy - 1) / 91);
        const inQ = (doy - 1) % 91;
        let mInQ, dInM, mLen;
        if (inQ < 28) { mInQ = 0; dInM = inQ + 1; mLen = 28; }
        else if (inQ < 63) { mInQ = 1; dInM = inQ - 27; mLen = 35; }
        else { mInQ = 2; dInM = inQ - 62; mLen = 28; }
        const wkOfYr = Math.floor((doy - 1) / 7) + 1;
        const secInWeek = ((inQ % 7) * 86400) + now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        const wkPct = (secInWeek / 604800 * 100);
        root.querySelector("#s454-main").textContent = `${wdNames[inQ % 7]}, ${dInM}. ${mNames[q * 3 + mInQ]} ${y}`;
        root.querySelector("#s454-sub").textContent = `${mLen}-${isEn ? "day month" : "Tage-Monat"} (${mLen / 7} ${isEn ? "weeks" : "Wochen"}) · Q${q + 1}`;
        root.querySelector("#s454-clock").textContent = localClock(now);
        root.querySelector("#s454-wk").textContent = `${isEn ? "Week" : "Woche"} ${wkOfYr}/52 · ${wkPct.toFixed(3)} %`;
        root.querySelector("#s454-bar").style.width = wkPct.toFixed(2) + "%";
      }
    },

    // #174 PAX-KALENDER (13 MONATE + MONAT COLUMBUS + PAX-WOCHE)
    {
      id: "cal_pax",
      icon: "🕊️",
      cat: "calendars",
      world: 14,
      name: { de: "Pax-Kalender", en: "Pax 13-Month Calendar" },
      desc: {
        de: "13 perfekte 28-Tage-Monate (mit dem 12. Monat 'Columbus') + 7-Tage-'Pax'-Schaltwoche + Live-Uhr.",
        en: "13 crisp 28-day months (featuring month 'Columbus') + 7-day 'Pax' leap week + live clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PAX CALENDAR (13×28 + COLUMBUS & PAX WEEK)" : "PAX-KALENDER (13×28 + MONAT COLUMBUS & PAX-WOCHE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "PAX DATE (ALWAYS SUNDAY 1ST)" : "PAX-DATUM (IMMER SONNTAG, DER 1.)"}</div><div class="yc-big" id="pax-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="pax-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · YEAR PROGRESS" : "LIVE-UHR · JAHRESFORTSCHRITT"}</div><div class="yc-big" id="pax-clock">00:00:00</div><div class="mod-card-desc" id="pax-yr" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="pax-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const months = ["January","February","March","April","May","June","July","August","September","October","November","Columbus","December"];
        const wds = isEn ? ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"] : ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
        const y = now.getFullYear(), doy = getDOY(now);
        const mIdx = Math.min(12, Math.floor((doy - 1) / 28));
        const dInM = ((doy - 1) % 28) + 1;
        const isPaxLeap = (y % 100 === 99) || (y % 6 === 0 && y % 400 !== 0);
        const pct = Math.min(100, doy / 365 * 100);
        root.querySelector("#pax-main").textContent = doy > 364
          ? `Pax ${isEn ? "Day" : "Tag"} ${doy - 364} · ${y}`
          : `${wds[(dInM - 1) % 7]}, ${dInM}. ${months[mIdx]} ${y}`;
        root.querySelector("#pax-sub").textContent = `${isEn ? "Month" : "Monat"} ${mIdx + 1}/13 · ${isPaxLeap ? (isEn ? "Pax Leap-Week Year!" : "Pax-Schaltwochen-Jahr!") : (isEn ? "Standard 52-Week Year" : "52-Wochen-Normaljahr")}`;
        root.querySelector("#pax-clock").textContent = localClock(now);
        root.querySelector("#pax-yr").textContent = `${isEn ? "Day" : "Tag"} ${doy} / 364 · ${pct.toFixed(2)} %`;
        root.querySelector("#pax-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #175 POSITIVISTISCHER KALENDER (AUGUSTE COMTE, 13 DENKER-MONATE)
    {
      id: "cal_positivist",
      icon: "📚",
      cat: "calendars",
      world: 14,
      name: { de: "Positivistischer Kalender", en: "Positivist Calendar (Comte)" },
      desc: {
        de: "1849 von Auguste Comte: 13 Denker-Monate (Moses, Homer, Gutenberg, Shakespeare…) + Live-Uhr.",
        en: "1849 by Auguste Comte: 13 thinker months (Moses, Homer, Gutenberg, Shakespeare…) + live clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "AUGUSTE COMTE'S POSITIVIST CALENDAR (13 THINKER MONTHS)" : "POSITIVISTISCHER KALENDER (13 DENKER-MONATE NACH COMTE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "POSITIVIST DATE (ERA SINCE 1789)" : "POSITIVISTISCHES DATUM (ÄRA SEIT 1789)"}</div><div class="yc-big" id="pos-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="pos-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · EPOCH THEME" : "LIVE-UHR · EPOCHEN-THEMA"}</div><div class="yc-big" id="pos-clock">00:00:00</div><div class="mod-card-desc" id="pos-theme" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Every month honors a pioneer of human civilization – and every single day of the year honors a great thinker." : "Jeder Monat ehrt einen Pionier der Menschheitsgeschichte – 13 Monate à 28 Tage + Tag der Toten."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const months = [
          ["Moses","Theokratie","Theocracy"],["Homer","Antike Poesie","Ancient Poetry"],
          ["Aristoteles","Antike Philosophie","Ancient Philosophy"],["Archimedes","Antike Wissenschaft","Ancient Science"],
          ["Cäsar","Militärische Zivilisation","Military Civilization"],["Paulus","Katholizismus","Catholicism"],
          ["Karl d. Große","Feudalismus","Feudal Civilization"],["Dante","Moderne Epik","Modern Epic"],
          ["Gutenberg","Moderne Industrie","Modern Industry"],["Shakespeare","Modernes Drama","Modern Drama"],
          ["Descartes","Moderne Philosophie","Modern Philosophy"],["Friedrich II.","Moderne Staatskunst","Modern Statesmanship"],
          ["Bichat","Moderne Wissenschaft","Modern Science"]
        ];
        const y = now.getFullYear(), doy = getDOY(now), eraYr = y - 1788;
        let main, sub, theme;
        if (doy === 365) {
          main = isEn ? "Festival of All the Dead" : "Fest aller Toten";
          sub = `${isEn ? "Year" : "Jahr"} ${eraYr} (${y})`;
          theme = isEn ? "Day 365 (Complementary Day)" : "Tag 365 (Ergänzungstag)";
        } else if (doy === 366) {
          main = isEn ? "Festival of Holy Women" : "Fest der großen Frauen";
          sub = `${isEn ? "Year" : "Jahr"} ${eraYr} (${y})`;
          theme = isEn ? "Leap Day 366" : "Schalttag 366";
        } else {
          const m = Math.floor((doy - 1) / 28);
          const d = ((doy - 1) % 28) + 1;
          main = `${d}. ${months[m][0]} · ${eraYr}`;
          sub = `${isEn ? "Month" : "Monat"} ${m + 1}/13 · ${isEn ? "Week" : "Woche"} ${Math.ceil(d / 7)}/4`;
          theme = isEn ? months[m][2] : months[m][1];
        }
        root.querySelector("#pos-main").textContent = main;
        root.querySelector("#pos-sub").textContent = sub;
        root.querySelector("#pos-clock").textContent = localClock(now);
        root.querySelector("#pos-theme").textContent = theme;
      }
    },

    // #176 TRANQUILITY-KALENDER (EPOCHE: APOLLO 11 MONDLANDUNG!)
    {
      id: "cal_tranquility",
      icon: "🧑‍🚀",
      cat: "calendars",
      world: 14,
      name: { de: "Tranquility-Mondkalender", en: "Tranquility Calendar" },
      desc: {
        de: "Epoche: Apollo-11-Mondlandung (20. Juli 1969, 20:17:40 UTC) + live tickende Sekunden seit dem ersten Schritt!",
        en: "Epoch: Apollo 11 Moon Landing (July 20, 1969 20:17:40 UTC) + live ticking seconds since Tranquility Base!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "TRANQUILITY CALENDAR · LIVE SECONDS SINCE APOLLO 11" : "TRANQUILITY-KALENDER · LIVE-SEKUNDEN SEIT APOLLO 11"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "TRANQUILITY DATE (AFTER TRANQUILITY)" : "TRANQUILITY-DATUM (AT)"}</div><div class="yc-big" id="trq-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="trq-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "SECONDS SINCE MOON LANDING" : "SEKUNDEN SEIT DER MONDLANDUNG"}</div><div class="yc-big" id="trq-sec" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="trq-utc" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="trq-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        // Apollo 11 Touchdown: 20. Juli 1969, 20:17:40 UTC
        const epochMs = Date.UTC(1969, 6, 20, 20, 17, 40);
        const secSince = Math.floor((now.getTime() - epochMs) / 1000);
        const months = ["Archimedes","Brahe","Copernicus","Darwin","Einstein","Faraday","Galileo","Hippocrates","Imhotep","Jung","Kepler","Lavoisier","Mendel"];
        const y = now.getUTCFullYear();
        let yrStart = Date.UTC(y, 6, 21, 0, 0, 0);
        let atYear = y - 1968;
        if (now.getTime() < yrStart) { yrStart = Date.UTC(y - 1, 6, 21, 0, 0, 0); atYear = y - 1969; }
        const doy = Math.floor((now.getTime() - yrStart) / 86400000);
        const main = doy >= 364
          ? `${isEn ? "Moon Landing Day" : "Mondlandungs-Tag"} · ${atYear} AT`
          : `${(doy % 28) + 1}. ${months[Math.floor(doy / 28)]} ${atYear} AT`;
        root.querySelector("#trq-main").textContent = main;
        root.querySelector("#trq-sub").textContent = `${isEn ? "13 Scientist Months · Year" : "13 Forscher-Monate · Jahr"} ${atYear} After Tranquility`;
        root.querySelector("#trq-sec").textContent = `${ctx.fmtNum(secSince)} s`;
        root.querySelector("#trq-utc").textContent = `${utcClock(now)} · ${(secSince / 86400).toFixed(2)} ${isEn ? "days" : "Tage"}`;
        root.querySelector("#trq-bar").style.width = Math.min(100, (doy + 1) / 365 * 100).toFixed(2) + "%";
      }
    },

    // #177 METRISCHER 36-DEKADEN-KALENDER + DEZIMALTAG-PROZENT
    {
      id: "cal_metric_decades",
      icon: "🔟",
      cat: "calendars",
      world: 14,
      name: { de: "36-Dekaden-Metrik-Kal.", en: "Metric 36-Decade Cal." },
      desc: {
        de: "36 Zehntage-Dekaden (360 Tage + 5/6 Epiloge) + live Prozent-Uhr des Tages auf 0,001 % genau!",
        en: "36 ten-day decades (360 days + 5/6 epilogue days) + live day-percentage clock to 0.001%!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "METRIC 36-DECADE CALENDAR + LIVE DECIMAL-DAY CLOCK" : "METRISCHER 36-DEKADEN-KALENDER + DEZIMALTAG-PROZENTUHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "METRIC DECADE & DAY (1–10)" : "METRISCHE DEKADE & TAG (1–10)"}</div><div class="yc-big" id="met-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="met-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE METRIC DAY (%)" : "LIVE METRISCHER TAG (%)"}</div><div class="yc-big" id="met-pct">00.000 %</div><div class="mod-card-desc" id="met-milli" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="met-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const doy = getDOY(now);
        const secDay = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        const dayPct = (secDay / 86400) * 100;
        const millidays = Math.floor(secDay / 86.4);
        let main, sub;
        if (doy > 360) {
          main = `${isEn ? "Epilogue Day" : "Epilog-Tag"} ${doy - 360} · ${now.getFullYear()}`;
          sub = isEn ? "Year-end metric transition days" : "Metrische Übergangstage am Jahresende";
        } else {
          const dec = Math.floor((doy - 1) / 10) + 1;
          const dInDec = ((doy - 1) % 10) + 1;
          main = `${isEn ? "Decade" : "Dekade"} ${pad2(dec)} · ${isEn ? "Day" : "Tag"} ${dInDec}/10`;
          sub = `${now.getFullYear()} · ${doy}/360 (${(doy / 360 * 100).toFixed(1)} %)`;
        }
        root.querySelector("#met-main").textContent = main;
        root.querySelector("#met-sub").textContent = sub;
        root.querySelector("#met-pct").textContent = `${dayPct.toFixed(3)} %`;
        root.querySelector("#met-milli").textContent = `${millidays} Millidays (md) · ${localClock(now)}`;
        root.querySelector("#met-bar").style.width = dayPct.toFixed(2) + "%";
      }
    },

    // #178 SONNENWEND-KALENDER (NEUJAHR AM 21. DEZEMBER)
    {
      id: "cal_solstice",
      icon: "🌞",
      cat: "calendars",
      world: 14,
      name: { de: "Sonnenwend-Kalender", en: "Solstice-Start Calendar" },
      desc: {
        de: "Astronomisch logisch: Das Jahr startet exakt zur Wintersonnenwende (21. Dez.) in 4×91-Tage-Saisons.",
        en: "Astronomically aligned: Year starts at Winter Solstice (Dec 21) in 4 equal 91-day seasons."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SOLSTICE-START SEASONAL CALENDAR + LIVE YEAR SECONDS" : "SONNENWEND-KALENDER (4×91 TAGE) + LIVE-SEKUNDEN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SOLSTICE SEASON & DAY" : "SONNENWEND-SAISON & TAG"}</div><div class="yc-big" id="solc-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="solc-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "SECONDS INTO SOLSTICE YEAR" : "SEKUNDEN IM SONNENWEND-JAHR"}</div><div class="yc-big" id="solc-sec" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="solc-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="solc-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear();
        let solStart = new Date(y, 11, 21, 0, 0, 0);
        let solEnd = new Date(y + 1, 11, 21, 0, 0, 0);
        let solYr = y + 1;
        if (now < solStart) { solStart = new Date(y - 1, 11, 21, 0, 0, 0); solEnd = new Date(y, 11, 21, 0, 0, 0); solYr = y; }
        const elapsedSec = Math.floor((now - solStart) / 1000);
        const remSec = Math.max(0, Math.floor((solEnd - now) / 1000));
        const dayIdx = Math.floor(elapsedSec / 86400);
        const seasons = isEn ? ["❄️ Winter","🌱 Spring","☀️ Summer","🍂 Autumn"] : ["❄️ Winter","🌱 Frühling","☀️ Sommer","🍂 Herbst"];
        const sIdx = Math.min(3, Math.floor(dayIdx / 91));
        const sDay = (dayIdx % 91) + 1;
        const pct = Math.min(100, elapsedSec / ((solEnd - solStart) / 1000) * 100);
        root.querySelector("#solc-main").textContent = `${seasons[sIdx]} · ${isEn ? "Day" : "Tag"} ${sDay}/91`;
        root.querySelector("#solc-sub").textContent = `${isEn ? "Solstice Year" : "Sonnenwend-Jahr"} ${solYr} · ${pct.toFixed(4)} %`;
        root.querySelector("#solc-sec").textContent = `${ctx.fmtNum(elapsedSec)} s`;
        root.querySelector("#solc-cd").textContent = `${isEn ? "Next Solstice:" : "Nächste Sonnenwende:"} ${ctx.fmtDur(remSec)}`;
        root.querySelector("#solc-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #179 4-4-5 EINZELHANDELS- & GESCHÄFTSKALENDER
    {
      id: "cal_retail_445",
      icon: "🏪",
      cat: "calendars",
      world: 14,
      name: { de: "4-4-5-Retail-Kalender", en: "4-4-5 Retail Fiscal Cal." },
      desc: {
        de: "Der geheime Finanzkalender großer Handelsketten (4+4+5 Wochen pro Quartal) + Live-Perioden-Countdown.",
        en: "The fiscal calendar used by global retailers (4+4+5 weeks per quarter) + live period countdown."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "4-4-5 RETAIL FISCAL CALENDAR + LIVE PERIOD COUNTDOWN" : "4-4-5-RETAIL-GESCHÄFTSKALENDER + PERIODEN-COUNTDOWN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "FISCAL QUARTER & PERIOD" : "FISKAL-QUARTAL & PERIODE"}</div><div class="yc-big" id="r445-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="r445-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · PERIOD END" : "LIVE-UHR · PERIODEN-ENDE"}</div><div class="yc-big" id="r445-clock">00:00:00</div><div class="mod-card-desc" id="r445-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="r445-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear(), doy = Math.min(364, getDOY(now));
        const q = Math.floor((doy - 1) / 91); // 0..3
        const inQ = (doy - 1) % 91; // 0..90
        let pInQ, pStart, pLen;
        if (inQ < 28) { pInQ = 0; pStart = 0; pLen = 28; }
        else if (inQ < 56) { pInQ = 1; pStart = 28; pLen = 28; }
        else { pInQ = 2; pStart = 56; pLen = 35; }
        const periodNum = q * 3 + pInQ + 1;
        const dayInP = inQ - pStart + 1;
        const remDays = pLen - dayInP;
        const secLeftToday = 86400 - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds());
        const remSec = remDays * 86400 + secLeftToday;
        const pct = ((dayInP - 1 + (86400 - secLeftToday) / 86400) / pLen * 100);
        root.querySelector("#r445-main").textContent = `FY${y} · Q${q + 1} · P${pad2(periodNum)}`;
        root.querySelector("#r445-sub").textContent = `${pLen / 7}-${isEn ? "Week Period" : "Wochen-Periode"} · ${isEn ? "Day" : "Tag"} ${dayInP}/${pLen}`;
        root.querySelector("#r445-clock").textContent = localClock(now);
        root.querySelector("#r445-cd").textContent = `${isEn ? "Period ends in:" : "Periode endet in:"} ${ctx.fmtDur(remSec)}`;
        root.querySelector("#r445-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #180 DIE 14 EWIGEN JAHRES-MUSTER (WIEDERVERWENDBARE KALENDER)
    {
      id: "cal_14_patterns",
      icon: "♻️",
      cat: "calendars",
      world: 14,
      name: { de: "14 Jahres-Kalendermuster", en: "14 Perpetual Year Patterns" },
      desc: {
        de: "Es gibt nur 14 mögliche Jahreskalender! Finde heraus, welche alten Kalender 1:1 wiederverwendbar sind.",
        en: "There are only 14 possible Gregorian year calendars! Find which past & future years match 1:1."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._renderPattern = (yr) => {
          const leap = isLeap(yr);
          const jan1 = new Date(yr, 0, 1).getDay(); // 0=Sun..6=Sat
          const patIdx = (leap ? 7 : 0) + ((jan1 + 6) % 7) + 1; // 1..14
          const wdNames = isEn ? ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"] : ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
          const past = [], future = [];
          for (let y = yr - 1; y >= 1900 && past.length < 5; y--) {
            if (isLeap(y) === leap && new Date(y, 0, 1).getDay() === jan1) past.push(y);
          }
          for (let y = yr + 1; y <= 2150 && future.length < 5; y++) {
            if (isLeap(y) === leap && new Date(y, 0, 1).getDay() === jan1) future.push(y);
          }
          root.querySelector("#p14-main").textContent = `${isEn ? "Template" : "Muster"} #${patIdx} / 14 (${yr})`;
          root.querySelector("#p14-sub").textContent = `${isEn ? "Starts on" : "Startet am"} ${wdNames[jan1]} · ${leap ? (isEn ? "Leap Year (366d)" : "Schaltjahr (366 T.)") : (isEn ? "Common Year (365d)" : "Normaljahr (365 T.)")}`;
          root.querySelector("#p14-matches").textContent = `${isEn ? "Identical past:" : "Identisch früher:"} ${past.join(", ")} · ${isEn ? "Future:" : "Zukunft:"} ${future.join(", ")}`;
        };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "THE 14 PERPETUAL YEAR TEMPLATES + LIVE CLOCK" : "DIE 14 EWIGEN JAHRESKALENDER-MUSTER + LIVE-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "ACTIVE YEAR TEMPLATE" : "AKTIVES JAHRES-MUSTER"}</div><div class="yc-big" id="p14-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="p14-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK" : "LIVE-UHR"}</div><div class="yc-big" id="p14-clock">00:00:00</div><div class="mod-card-desc" id="p14-matches" style="margin-top:4px">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CHECK ANY YEAR (1900–2150)" : "BELIEBIGES JAHR PRÜFEN (1900–2150)"}</div>
            <div class="oracle-row"><input type="number" id="p14-yr" class="field-input" min="1900" max="2150" value="${new Date().getFullYear()}" style="max-width:130px"></div>
          </div>
        `;
        root.querySelector("#p14-yr").addEventListener("input", (e) => {
          const v = parseInt(e.target.value, 10);
          if (v >= 1900 && v <= 2150) root._renderPattern(v);
        });
        root._renderPattern(new Date().getFullYear());
      },
      update(root) {
        root.querySelector("#p14-clock").textContent = localClock(new Date());
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
