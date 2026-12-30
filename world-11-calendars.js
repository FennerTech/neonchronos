/* ==========================================================================
   NEON CHRONOS – Welt 11: 14 Ungewöhnliche Kalender & faszinierende
                  Zeitrechnungen (#137–#150) – ALLE mit eigener Live-Uhr!
   100 % lokal, DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function toRoman(num) {
    if (num <= 0 || num > 4999) return String(num);
    const map = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    let n = Math.floor(num), out = "";
    for (const [v, s] of map) { while (n >= v) { out += s; n -= v; } }
    return out;
  }

  function isLeapYear(y) {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  }

  function getDayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d.getTime() - start.getTime()) / 86400000) + 1;
  }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78"
    };
  }

  function safeIntlCal(date, locale, cal) {
    try {
      return new Intl.DateTimeFormat(`${locale}-u-ca-${cal}`, {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      }).format(date);
    } catch {
      return date.toLocaleDateString(locale);
    }
  }

  function secUntilSunsetApprox(now) {
    // Sonnenuntergang-Näherung ~18:00 Ortszeit für kalendarischen Tageswechsel
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 18, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    return Math.max(0, Math.floor((target - now) / 1000));
  }

  // ====================
  // REGISTRIERUNG WELT 11 (#137–#150) – ALLE LIVE TICKEND!
  // ====================
  NC.ext.registerWorld([
    // #137 FRANZÖSISCHER REVOLUTIONSKALENDER + LIVE DEZIMALUHR
    {
      id: "cal_french_rev",
      icon: "🇫🇷",
      cat: "calendars",
      world: 11,
      name: { de: "Revolutionskalender", en: "French Republican Cal." },
      desc: {
        de: "12 Jahreszeiten-Monate, 10-Tage-Dekade, Revolutionsjahr seit 1792 + live Dezimaluhr!",
        en: "12 seasonal months, 10-day decade week, year since 1792 + live decimal clock!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const months = [
          ["Vendémiaire","Weinlesemonat","Vintage"],["Brumaire","Nebelmonat","Fog"],
          ["Frimaire","Reifmonat","Frost"],["Nivôse","Schneemonat","Snow"],
          ["Pluviôse","Regenmonat","Rain"],["Ventôse","Windmonat","Wind"],
          ["Germinal","Keimmonat","Germination"],["Floréal","Blütenmonat","Flower"],
          ["Prairial","Wiesenmonat","Meadow"],["Messidor","Erntemonat","Harvest"],
          ["Thermidor","Hitzemonat","Heat"],["Fructidor","Fruchtmonat","Fruit"]
        ];
        const decadeDays = ["Primidi","Duodi","Tridi","Quartidi","Quintidi","Sextidi","Septidi","Octidi","Nonidi","Décadi"];
        const sanscul = ["Fête de la Vertu","Fête du Génie","Fête du Travail","Fête de l'Opinion","Fête des Récompenses","Fête de la Révolution"];
        root._calcFr = (d) => {
          const y = d.getFullYear();
          let eq = new Date(y, 8, 22, 0, 0, 0), revYear = y - 1791;
          if (d < eq) { eq = new Date(y - 1, 8, 22, 0, 0, 0); revYear = y - 1792; }
          const dayIdx = Math.floor((d - eq) / 86400000);
          if (dayIdx >= 360) return { main: sanscul[Math.min(5, dayIdx - 360)], sub: `An ${toRoman(revYear)} (${revYear})` };
          const mIdx = Math.floor(dayIdx / 30), day = (dayIdx % 30) + 1;
          return { main: `${day}. ${months[mIdx][0]} · An ${toRoman(revYear)}`, sub: `${decadeDays[(day - 1) % 10]} · ${isEn ? months[mIdx][2] : months[mIdx][1]}` };
        };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "FRENCH REPUBLICAN CALENDAR + LIVE DECIMAL CLOCK" : "FRANZÖSISCHER REVOLUTIONSKALENDER + LIVE-DEZIMALUHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "REPUBLICAN DATE" : "REVOLUTIONSDATUM"}</div><div class="yc-big" id="fr-main" style="font-size:clamp(16px,2.5vw,24px)">–</div><div class="mod-card-desc" id="fr-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "DECIMAL TIME (10:100:100)" : "LIVE-DEZIMALUHR (10:100:100)"}</div><div class="yc-big" id="fr-clock">0:00:00</div><div class="mod-card-desc" id="fr-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY DATE" : "WUNSCHDATUM UMRECHNEN"}</div>
            <div class="oracle-row"><input type="date" id="fr-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px"><span class="radar-badge" id="fr-conv">–</span></div>
          </div>
        `;
        root.querySelector("#fr-in").addEventListener("input", (e) => {
          if (e.target.value) root.querySelector("#fr-conv").textContent = root._calcFr(new Date(e.target.value + "T12:00:00")).main;
        });
        root.querySelector("#fr-conv").textContent = root._calcFr(new Date()).main;
      },
      update(root, ctx) {
        if (!root._calcFr) return;
        const now = new Date();
        const cur = root._calcFr(now);
        const ms = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) * 1000 + now.getMilliseconds();
        const dec = Math.floor((ms / 86400000) * 100000);
        root.querySelector("#fr-main").textContent = cur.main;
        root.querySelector("#fr-sub").textContent = cur.sub;
        root.querySelector("#fr-clock").textContent = `${Math.floor(dec / 10000)}:${pad2(Math.floor((dec % 10000) / 100))}:${pad2(dec % 100)}`;
        root.querySelector("#fr-sec").textContent = `${ctx.fmtNum(dec)} / 100.000`;
      }
    },

    // #138 INTERNATIONALER 13-MONATS-KALENDER (SOL) + LIVE TICKER
    {
      id: "cal_13month",
      icon: "🗓",
      cat: "calendars",
      world: 11,
      name: { de: "13-Monats-Kalender (Sol)", en: "13-Month Fixed Cal." },
      desc: {
        de: "13 perfekte 28-Tage-Monate inkl. „Sol“ + live Uhrzeit & Sekunden bis zum Jahrestag!",
        en: "13 equal 28-day months including \"Sol\" + live clock & seconds until Year Day!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const months = isEn
          ? ["January","February","March","April","May","June","Sol (13th!)","July","August","September","October","November","December"]
          : ["Januar","Februar","März","April","Mai","Juni","Sol (13. Monat!)","Juli","August","September","Oktober","November","Dezember"];
        const wdays = isEn ? ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] : ["So","Mo","Di","Mi","Do","Fr","Sa"];
        const now = new Date(), y = now.getFullYear(), leap = isLeapYear(y);
        let doy = getDayOfYear(now), label = "", dayInM = 0;
        if (leap && doy === 169) label = isEn ? `Leap Day ${y}` : `Schalttag ${y}`;
        else {
          if (leap && doy > 169) doy -= 1;
          if (doy === 365) label = isEn ? `Year Day ${y} (Dec 31)` : `Jahrestag ${y} (31. Dez.)`;
          else {
            dayInM = ((doy - 1) % 28) + 1;
            label = `${wdays[(dayInM - 1) % 7]}, ${dayInM}. ${months[Math.floor((doy - 1) / 28)]} ${y}`;
          }
        }
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "13-MONTH FIXED CALENDAR (13 × 28 + 1)" : "13-MONATS-KALENDER (13 × 28 + JAHRESTAG)"}</div>
            <span class="radar-badge" id="m13-clock">00:00:00</span>
          </div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-big" style="font-size:clamp(18px,2.8vw,28px)">${label}</div>
            <div class="mod-card-desc" id="m13-cd" style="margin-top:5px;color:var(--cyan)">–</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:420px;margin:0 auto" id="m13-grid"></div>
        `;
        const g = root.querySelector("#m13-grid");
        wdays.forEach(w => { const hd = document.createElement("div"); hd.style.cssText = "text-align:center;font-size:10px;font-weight:800;color:var(--gold);padding:3px"; hd.textContent = w; g.appendChild(hd); });
        for (let d = 1; d <= 28; d++) {
          const cell = document.createElement("div");
          const isCur = d === dayInM;
          cell.style.cssText = `text-align:center;padding:6px 0;border-radius:7px;font-family:Consolas,monospace;font-size:12px;font-weight:800;border:1px solid ${isCur ? "var(--gold)" : "var(--border)"};background:${isCur ? "rgba(214,189,120,.26)" : "rgba(0,0,0,.25)"};color:${isCur ? "var(--gold)" : "var(--words)"}`;
          cell.textContent = String(d); g.appendChild(cell);
        }
      },
      update(root, ctx) {
        const cl = root.querySelector("#m13-clock");
        if (!cl) return;
        const now = new Date();
        cl.textContent = now.toLocaleTimeString(ctx.loc());
        const yrDay = new Date(now.getFullYear(), 11, 31, 0, 0, 0);
        if (yrDay <= now) yrDay.setFullYear(yrDay.getFullYear() + 1);
        const rem = BigInt(Math.max(0, Math.floor((yrDay - now) / 1000)));
        root.querySelector("#m13-cd").textContent = `${ctx.lang() === "en" ? "Until timeless Year Day" : "Bis zum wochentagsfreien Jahrestag"}: ${ctx.fmtDur(rem)}`;
      }
    },

    // #139 MARS-DARIAN-KALENDER + LIVE MARS-WELTZEIT (MTC)
    {
      id: "cal_mars_darian",
      icon: "🔴",
      cat: "calendars",
      world: 11,
      name: { de: "Mars-Darian-Kalender", en: "Mars Darian Calendar" },
      desc: {
        de: "24 Mars-Monate, Mars-Jahr seit 1609, Sol & live tickende Mars-Weltzeit (MTC)!",
        en: "24 Martian months, Mars Year since 1609, Sol date & live Coordinated Mars Time (MTC)!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DARIAN MARTIAN CALENDAR (24 MONTHS · 668 SOLS)" : "MARS-DARIAN-KALENDER (24 MONATE · LIVE MARS-UHRZEIT)"}</div></div>
          <div class="yc-pair">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "MARTIAN DATE" : "MARS-DATUM"}</div><div class="yc-big" id="md-date" style="font-size:clamp(16px,2.4vw,24px)">–</div><div class="mod-card-desc" id="md-wd" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "COORDINATED MARS TIME (MTC)" : "MARS-WELTZEIT (MTC · 24h 39m SOL)"}</div><div class="yc-big" id="md-mtc">00:00:00</div><div class="mod-card-desc" id="md-msd" style="margin-top:4px">MSD –</div></div>
          </div>
        `;
      },
      update(root) {
        const dEl = root.querySelector("#md-date");
        if (!dEl) return;
        const mNames = ["Sagittarius","Dhanus","Capricornus","Makara","Aquarius","Kumbha","Pisces","Mina","Aries","Mesha","Taurus","Rishabha","Gemini","Mithuna","Cancer","Karka","Leo","Simha","Virgo","Kanya","Libra","Tula","Scorpius","Vrishika"];
        const wNames = ["Sol Solis","Sol Lunae","Sol Martis","Sol Mercurii","Sol Jovis","Sol Veneris","Sol Saturni"];
        const jd = Date.now() / 86400000 + 2440587.5;
        const msd = (jd - 2451549.5) / 1.0274912517 + 44796.0 - 0.0009626;
        const mtcHours = ((msd % 1) + 1) % 1 * 24;
        const mh = Math.floor(mtcHours), mm = Math.floor((mtcHours - mh) * 60), ms = Math.floor(((mtcHours - mh) * 60 - mm) * 60);
        const darianSols = Math.floor(msd + 94129);
        const mYear = Math.floor(darianSols / 668.5907);
        const solOfYear = Math.max(0, Math.floor(darianSols - mYear * 668.5907));
        const mIdx = Math.min(23, Math.floor(solOfYear / 27.85));
        const solOfMonth = (solOfYear % 28) + 1;
        dEl.textContent = `${solOfMonth}. ${mNames[mIdx]} ${mYear}`;
        root.querySelector("#md-wd").textContent = `${wNames[(solOfMonth - 1) % 7]} · Sol ${solOfYear + 1} / 668`;
        root.querySelector("#md-mtc").textContent = `${pad2(mh)}:${pad2(mm)}:${pad2(ms)}`;
        root.querySelector("#md-msd").textContent = `MSD: ${msd.toFixed(5)}`;
      }
    },

    // #140 HOLOZÄN-KALENDER (HE) + LIVE SEKUNDEN DER MENSCHHEITSÄRA
    {
      id: "cal_holocene",
      icon: "🗿",
      cat: "calendars",
      world: 11,
      name: { de: "Holozän-Kalender (HE)", en: "Holocene Calendar (HE)" },
      desc: {
        de: "Menschheitsära (Jahr + 10.000 = 12026 HE) + live tickende Sekunden seit Jahr 1 HE!",
        en: "Human Era (Year + 10,000 = 12026 HE) + live ticking seconds since Year 1 HE!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const heYear = new Date().getFullYear() + 10000;
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "HOLOCENE / HUMAN ERA (HE = YEAR + 10,000)" : "HOLOZÄN-KALENDER · MENSCHHEITSÄRA (+10.000)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "HUMAN ERA YEAR" : "HOLOZÄN-JAHR"}</div><div class="yc-big">${ctx.fmtNum(heYear)} HE</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE SECONDS SINCE 1 HE" : "LIVE-SEKUNDEN SEIT 1 HE"}</div><div class="yc-big" id="he-sec" style="font-size:clamp(16px,2.4vw,24px)">0</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY YEAR (NEGATIVE FOR BC)" : "JAHR UMRECHNEN (MINUS FÜR V. CHR.)"}</div>
            <div class="oracle-row"><input type="number" id="he-in" class="field-input" value="1973" style="max-width:140px"><span class="radar-badge" id="he-out">11.973 HE</span></div>
          </div>
        `;
        root.querySelector("#he-in").addEventListener("input", (e) => {
          root.querySelector("#he-out").textContent = `${ctx.fmtNum((Number(e.target.value) || 0) + 10000)} HE`;
        });
      },
      update(root, ctx) {
        const el = root.querySelector("#he-sec");
        if (!el) return;
        // 11.970 Jahre vor 1970 = 377.737.000.000 s + Unix-Sekunden
        const heSec = 377737000000n + BigInt(Math.floor(Date.now() / 1000));
        el.textContent = ctx.fmtNum(heSec) + " s";
      }
    },

    // #141 RÖMISCHER KALENDER (AUC) + LIVE RÖMISCHE TEMPORAL-STUNDEN (HORA / VIGILIA)
    {
      id: "cal_roman_auc",
      icon: "🦅",
      cat: "calendars",
      world: 11,
      name: { de: "Römischer Kalender (AUC)", en: "Roman Calendar (AUC)" },
      desc: {
        de: "Ab Urbe Condita (AUC), Kalenden/Nonen/Iden + live römische Tagesstunden (Hora / Vigilia)!",
        en: "Ab Urbe Condita (AUC), Kalends/Nones/Ides + live Roman hours (Hora / Vigilia)!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const mAcc = ["Ianuarias","Februarias","Martias","Apriles","Maias","Iunias","Iulias","Augustas","Septembres","Octobres","Novembres","Decembres"];
        root._romDate = (d) => {
          const y = d.getFullYear(), m = d.getMonth(), day = d.getDate(), auc = y + 753;
          const big = [2, 4, 6, 9].includes(m), nones = big ? 7 : 5, ides = big ? 15 : 13;
          let txt = "";
          if (day === 1) txt = `Kalendis ${mAcc[m]}`;
          else if (day === nones) txt = `Nonis ${mAcc[m]}`;
          else if (day === ides) txt = `Idibus ${mAcc[m]}`;
          else if (day < nones) txt = day === nones - 1 ? `Pridie Nonas ${mAcc[m]}` : `a. d. ${toRoman(nones - day + 1)} Nonas ${mAcc[m]}`;
          else if (day < ides) txt = day === ides - 1 ? `Pridie Idus ${mAcc[m]}` : `a. d. ${toRoman(ides - day + 1)} Idus ${mAcc[m]}`;
          else {
            const dim = new Date(y, m + 1, 0).getDate();
            txt = day === dim ? `Pridie Kalendas ${mAcc[(m + 1) % 12]}` : `a. d. ${toRoman(dim - day + 2)} Kalendas ${mAcc[(m + 1) % 12]}`;
          }
          return { txt, auc, rAuc: toRoman(auc) };
        };
        const cur = root._romDate(new Date());
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ROMAN CALENDAR (AUC) & LIVE ROMAN HOURS" : "RÖMISCHER KALENDER (AUC) & LIVE-TEMPORALSTUNDEN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${cur.auc} AUC (${cur.rAuc})</div><div class="yc-big" style="font-size:clamp(16px,2.4vw,24px)">${cur.txt}</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "ROMAN HOUR / WATCH" : "RÖMISCHE STUNDE / WACHE"}</div><div class="yc-big" id="rm-hora" style="font-size:clamp(16px,2.4vw,24px)">–</div><div class="mod-card-desc" id="rm-time" style="margin-top:4px">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY DATE" : "DATUM INS RÖMISCHE ÜBERSETZEN"}</div>
            <div class="oracle-row"><input type="date" id="rm-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px"><span class="radar-badge" id="rm-out">${cur.txt}</span></div>
          </div>
        `;
        root.querySelector("#rm-in").addEventListener("input", (e) => {
          if (!e.target.value) return;
          const r = root._romDate(new Date(e.target.value + "T12:00:00"));
          root.querySelector("#rm-out").textContent = `${r.txt} · ${r.auc} AUC`;
        });
      },
      update(root, ctx) {
        const hEl = root.querySelector("#rm-hora");
        if (!hEl) return;
        const now = new Date(), h = now.getHours();
        if (h >= 6 && h < 18) {
          hEl.textContent = `Hora ${toRoman(h - 5)} (Tag)`;
        } else {
          const nh = (h >= 18 ? h - 18 : h + 6);
          hEl.textContent = `Vigilia ${toRoman(Math.floor(nh / 3) + 1)} (Nacht)`;
        }
        root.querySelector("#rm-time").textContent = `${toRoman(h || 24)} : ${pad2(now.getMinutes())} : ${pad2(now.getSeconds())}`;
      }
    },

    // #142 DISKORDIANISCHER KALENDER + LIVE-SEKUNDEN-COUNTDOWN
    {
      id: "cal_discordian",
      icon: "🍎",
      cat: "calendars",
      world: 11,
      name: { de: "Diskordianischer Kalender", en: "Discordian Calendar" },
      desc: {
        de: "5 Jahreszeiten à 73 Tage, 5-Tage-Woche, YOLD-Jahr + live Sekunden bis zur nächsten Saison!",
        en: "5 seasons of 73 days, 5-day week, YOLD year + live countdown to next season!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DISCORDIAN CALENDAR (5 SEASONS × 73 DAYS)" : "DISKORDIANISCHER KALENDER (5 × 73 TAGE · LIVE)"}</div></div>
          <div class="yc-pair">
            <div class="yc-card highlight"><div class="yc-kicker" id="dc-yold">YOLD</div><div class="yc-big" id="dc-main" style="font-size:clamp(16px,2.4vw,24px)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "DAY SECOND & SEASON COUNTDOWN" : "TAGES-SEKUNDE & SAISON-COUNTDOWN"}</div><div class="yc-big" id="dc-clk">00:00:00</div><div class="mod-card-desc" id="dc-rem" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
        `;
      },
      update(root, ctx) {
        const mEl = root.querySelector("#dc-main");
        if (!mEl) return;
        const seasons = ["Chaos", "Discord", "Confusion", "Bureaucracy", "The Aftermath"];
        const days = ["Sweetmorn", "Boomtime", "Pungenday", "Prickle-Prickle", "Setting Orange"];
        const now = new Date(), yold = now.getFullYear() + 1166, leap = isLeapYear(now.getFullYear());
        let doy = getDayOfYear(now);
        if (leap && now.getMonth() === 1 && now.getDate() === 29) {
          mEl.textContent = "St. Tib's Day!";
        } else {
          if (leap && doy > 60) doy -= 1;
          const sIdx = Math.floor((doy - 1) / 73), sDay = ((doy - 1) % 73) + 1;
          mEl.textContent = `${days[(doy - 1) % 5]}, ${seasons[sIdx]} ${sDay}`;
          const secLeftDay = 86400 - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds());
          const remSeasonSec = BigInt((73 - sDay) * 86400 + secLeftDay);
          root.querySelector("#dc-rem").textContent = `→ ${seasons[(sIdx + 1) % 5]}: ${ctx.fmtDur(remSeasonSec)}`;
        }
        root.querySelector("#dc-yold").textContent = `${yold} YOLD`;
        root.querySelector("#dc-clk").textContent = `${now.toLocaleTimeString(ctx.loc())}`;
      }
    },

    // #143 JAPANISCHE ÄRA (GENGŌ) + LIVE TOKIO-UHR & WADOKEI
    {
      id: "cal_japanese_era",
      icon: "🗾",
      cat: "calendars",
      world: 11,
      name: { de: "Japanische Ära (Reiwa)", en: "Japanese Era (Gengō)" },
      desc: {
        de: "Kaiserliches Jahr (Reiwa / 令和) + live Tokio-Zeit (JST) & traditionelle Wadokei-Stunde!",
        en: "Imperial era year (Reiwa / 令和) + live Tokyo time (JST) & traditional Wadokei period!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const eras = [{ n:"Reiwa",k:"令和",s:2019 },{ n:"Heisei",k:"平成",s:1989 },{ n:"Shōwa",k:"昭和",s:1926 },{ n:"Taishō",k:"大正",s:1912 },{ n:"Meiji",k:"明治",s:1868 }];
        const conv = (y) => { const e = eras.find(x => y >= x.s); if (!e) return String(y); const n = y - e.s + 1; return `${e.n} ${n} (${e.k}${n === 1 ? "元" : n}年)`; };
        const curY = new Date().getFullYear();
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "JAPANESE ERA (GENGŌ) & LIVE TOKYO WADOKEI CLOCK" : "JAPANISCHE ÄRA (GENGŌ) & LIVE TOKIO-WADOKEI-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${curY}</div><div class="yc-big" style="font-size:clamp(18px,2.8vw,28px)">${conv(curY)}</div></div>
            <div class="yc-card"><div class="yc-kicker">TOKYO LIVE (JST · UTC+9)</div><div class="yc-big" id="jp-jst">00:00:00</div><div class="mod-card-desc" id="jp-wadokei" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY YEAR (1868–TODAY)" : "JAHR UMRECHNEN (AB 1868)"}</div>
            <div class="oracle-row"><input type="number" id="jp-in" class="field-input" min="1868" max="2100" value="1973" style="max-width:140px"><span class="radar-badge" id="jp-out">${conv(1973)}</span></div>
          </div>
        `;
        root.querySelector("#jp-in").addEventListener("input", (e) => { root.querySelector("#jp-out").textContent = conv(Number(e.target.value) || curY); });
      },
      update(root) {
        const jEl = root.querySelector("#jp-jst");
        if (!jEl) return;
        const now = new Date();
        const jst = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
        jEl.textContent = `${pad2(jst.getHours())}:${pad2(jst.getMinutes())}:${pad2(jst.getSeconds())}`;
        const wadokei = ["子 Ne (Ratte)","丑 Ushi (Ochse)","寅 Tora (Tiger)","卯 U (Hase)","辰 Tatsu (Drache)","巳 Mi (Schlange)","午 Uma (Pferd)","未 Hitsuji (Schaf)","申 Saru (Affe)","酉 Tori (Hahn)","戌 Inu (Hund)","亥 I (Eber)"];
        const idx = Math.floor(((jst.getHours() + 1) % 24) / 2);
        root.querySelector("#jp-wadokei").textContent = `Wadokei: ${wadokei[idx]}`;
      }
    },

    // #144 HEBRÄISCHER KALENDER + LIVE CHALAKIM-UHR (1.080 CHALAKIM / STD.)
    {
      id: "cal_hebrew",
      icon: "✡",
      cat: "calendars",
      world: 11,
      name: { de: "Hebräischer Kalender", en: "Hebrew Calendar" },
      desc: {
        de: "Lunisolar-Kalender (Anno Mundi) + live Chalakim-Uhr (1.080 Teile/Std.) & Sonnenuntergang!",
        en: "Lunisolar Hebrew calendar + live Chalakim clock (1,080 parts/hour) & sunset countdown!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en", loc = isEn ? "en" : "de";
        const todayStr = safeIntlCal(new Date(), loc, "hebrew");
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "HEBREW CALENDAR & LIVE CHALAKIM CLOCK" : "HEBRÄISCHER KALENDER & LIVE-CHALAKIM-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">ANNO MUNDI</div><div class="yc-big" style="font-size:clamp(16px,2.4vw,24px)">${todayStr}</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "CHALAKIM (1,080 / HOUR)" : "CHALAKIM-UHR (1.080 / STD.)"}</div><div class="yc-big" id="hb-chal">00 : 000</div><div class="mod-card-desc" id="hb-sun" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY DATE" : "WUNSCHDATUM UMRECHNEN"}</div>
            <div class="oracle-row"><input type="date" id="hb-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px"><span class="radar-badge" id="hb-out">${todayStr}</span></div>
          </div>
        `;
        root.querySelector("#hb-in").addEventListener("input", (e) => {
          if (e.target.value) root.querySelector("#hb-out").textContent = safeIntlCal(new Date(e.target.value + "T12:00:00"), loc, "hebrew");
        });
      },
      update(root, ctx) {
        const el = root.querySelector("#hb-chal");
        if (!el) return;
        const now = new Date();
        const secInHour = now.getMinutes() * 60 + now.getSeconds();
        const chalakim = Math.floor((secInHour / 3600) * 1080); // 1 Chelek = 3.333 Sekunden
        el.textContent = `${pad2(now.getHours())}h · ${String(chalakim).padStart(4, "0")} ch`;
        root.querySelector("#hb-sun").textContent = `${ctx.lang() === "en" ? "Next Hebrew day (sunset)" : "Nächster Tag (~Sonnenuntergang)"}: ${ctx.fmtDur(BigInt(secUntilSunsetApprox(now)))}`;
      }
    },

    // #145 ISLAMISCHER HIJRI-KALENDER + LIVE MAGHRIB-COUNTDOWN
    {
      id: "cal_islamic",
      icon: "☪",
      cat: "calendars",
      world: 11,
      name: { de: "Islamischer Kalender (Hijri)", en: "Islamic Hijri Calendar" },
      desc: {
        de: "354-Tage-Mondkalender (Anno Hegirae) + Live-Uhr & Countdown bis zum Tageswechsel!",
        en: "354-day lunar calendar (Anno Hegirae) + live clock & sunset day-change countdown!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en", loc = isEn ? "en" : "de";
        const todayStr = safeIntlCal(new Date(), loc, "islamic-umalqura");
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ISLAMIC HIJRI CALENDAR & SUNSET CLOCK" : "ISLAMISCHER HIJRI-KALENDER & LIVE-TAGESWECHSEL"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">ANNO HEGIRAE</div><div class="yc-big" style="font-size:clamp(16px,2.4vw,24px)">${todayStr}</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT HIJRI DAY (~MAGHRIB)" : "NÄCHSTER HIJRI-TAG (~MAGHRIB)"}</div><div class="yc-big" id="is-clk">00:00:00</div><div class="mod-card-desc" id="is-rem" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY DATE" : "WUNSCHDATUM UMRECHNEN"}</div>
            <div class="oracle-row"><input type="date" id="is-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px"><span class="radar-badge" id="is-out">${todayStr}</span></div>
          </div>
        `;
        root.querySelector("#is-in").addEventListener("input", (e) => {
          if (e.target.value) root.querySelector("#is-out").textContent = safeIntlCal(new Date(e.target.value + "T12:00:00"), loc, "islamic-umalqura");
        });
      },
      update(root, ctx) {
        const cl = root.querySelector("#is-clk");
        if (!cl) return;
        const now = new Date();
        cl.textContent = now.toLocaleTimeString(ctx.loc());
        root.querySelector("#is-rem").textContent = `${ctx.lang() === "en" ? "In" : "In"} ${ctx.fmtDur(BigInt(secUntilSunsetApprox(now)))}`;
      }
    },

    // #146 CHINESISCHER KALENDER + LIVE SHÍCHEN (12 DOPPELSTUNDEN) & 100 KE
    {
      id: "cal_chinese",
      icon: "🐉",
      cat: "calendars",
      world: 11,
      name: { de: "Chinesischer Kalender", en: "Chinese Zodiac & Shíchen" },
      desc: {
        de: "Monddatum, 60-Jahre-Tierkreis + live 12 Doppelstunden (Shíchen 時辰) & 100 Ke (刻)!",
        en: "Lunar date, 60-year Zodiac + live 12 double-hours (Shíchen 時辰) & 100 Ke (刻)!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const animals = isEn
          ? ["🐀 Rat","🐂 Ox","🐅 Tiger","🐇 Rabbit","🐉 Dragon","🐍 Snake","🐎 Horse","🐐 Goat","🐒 Monkey","🐓 Rooster","🐕 Dog","🐖 Pig"]
          : ["🐀 Ratte","🐂 Büffel","🐅 Tiger","🐇 Hase","🐉 Drache","🐍 Schlange","🐎 Pferd","🐐 Ziege","🐒 Affe","🐓 Hahn","🐕 Hund","🐖 Schwein"];
        const elems = isEn ? ["Wood","Fire","Earth","Metal","Water"] : ["Holz","Feuer","Erde","Metall","Wasser"];
        const zodiacFor = (y) => `${animals[((y - 4) % 12 + 12) % 12]} · ${elems[Math.floor((((y - 4) % 10 + 10) % 10) / 2)]} (${y % 2 === 0 ? "Yang" : "Yin"})`;
        const now = new Date();
        const lunar = safeIntlCal(now, isEn ? "en" : "de", "chinese");
        root._cnAnimals = animals;
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "CHINESE LUNAR CALENDAR, SHÍCHEN & 100 KE" : "CHINESISCHER KALENDER · SHÍCHEN & 100 KE (LIVE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${lunar}</div><div class="yc-big" style="font-size:clamp(16px,2.4vw,24px)">${zodiacFor(now.getFullYear())}</div></div>
            <div class="yc-card"><div class="yc-kicker">SHÍCHEN (時辰) & KE (刻)</div><div class="yc-big" id="cn-shi" style="font-size:clamp(16px,2.4vw,24px)">–</div><div class="mod-card-desc" id="cn-ke" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CHECK ANY BIRTH YEAR" : "TIERKREIS FÜR JEDES JAHR"}</div>
            <div class="oracle-row"><input type="number" id="cn-in" class="field-input" min="1900" max="2100" value="1973" style="max-width:140px"><span class="radar-badge" id="cn-out">${zodiacFor(1973)}</span></div>
          </div>
        `;
        root.querySelector("#cn-in").addEventListener("input", (e) => { root.querySelector("#cn-out").textContent = zodiacFor(Number(e.target.value) || now.getFullYear()); });
      },
      update(root) {
        const el = root.querySelector("#cn-shi");
        if (!el || !root._cnAnimals) return;
        const now = new Date();
        const shiIdx = Math.floor(((now.getHours() + 1) % 24) / 2);
        const secDay = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        const ke = (secDay / 864).toFixed(2); // 100 Ke pro Tag (1 Ke = 14,4 Min.)
        el.textContent = root._cnAnimals[shiIdx];
        root.querySelector("#cn-ke").textContent = `${ke} / 100 Ke (刻) · ${now.toLocaleTimeString()}`;
      }
    },

    // #147 KELTISCHES JAHRESRAD + LIVE SONNENGRAD & SEKUNDEN-COUNTDOWN
    {
      id: "cal_celtic_wheel",
      icon: "☸",
      cat: "calendars",
      world: 11,
      name: { de: "Keltisches Jahresrad", en: "Celtic Wheel of the Year" },
      desc: {
        de: "8 Jahreskreisfeste als Neon-Rad mit live tickender Sonnengradzahl & Sekunden-Countdown!",
        en: "8 seasonal festivals on a neon wheel with live solar degree & second countdown!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._fests = [
          { m: 1, d: 1, n: "Imbolc" }, { m: 2, d: 20, n: "Ostara" }, { m: 4, d: 1, n: "Beltane" }, { m: 5, d: 21, n: "Litha" },
          { m: 7, d: 1, n: "Lughnasadh" }, { m: 8, d: 22, n: "Mabon" }, { m: 9, d: 31, n: "Samhain" }, { m: 11, d: 21, n: "Yule" }
        ];
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "CELTIC WHEEL OF THE YEAR (LIVE)" : "KELTISCHES JAHRESRAD (LIVE-COUNTDOWN)"}</div>
            <span class="radar-badge" id="cw-cd">–</span>
          </div>
          <div class="timer-center">
            <canvas id="cw-cv" width="320" height="320" style="width:100%;max-width:290px;height:auto;border-radius:50%;border:1px solid var(--border);background:#030908"></canvas>
            <div class="modal-msg" id="cw-deg">0.0000°</div>
          </div>
        `;
      },
      update(root, ctx) {
        const cv = root.querySelector("#cw-cv");
        if (!cv || !root._fests) return;
        const now = new Date(), y = now.getFullYear();
        let nextF = null, bestDiff = Infinity;
        for (const f of root._fests) {
          let dt = new Date(y, f.m, f.d);
          if (dt <= now) dt = new Date(y + 1, f.m, f.d);
          const diff = dt - now;
          if (diff < bestDiff) { bestDiff = diff; nextF = f; }
        }
        root.querySelector("#cw-cd").textContent = `${nextF.n} · ${ctx.fmtDur(BigInt(Math.floor(bestDiff / 1000)))}`;
        const yearStart = new Date(y, 0, 1).getTime(), yearEnd = new Date(y + 1, 0, 1).getTime();
        const frac = (now.getTime() - yearStart) / (yearEnd - yearStart);
        root.querySelector("#cw-deg").textContent = `${(frac * 360).toFixed(5)}° · ${now.toLocaleTimeString(ctx.loc())}`;

        const c = cv.getContext("2d"), pal = getPalette();
        c.clearRect(0, 0, 320, 320);
        c.strokeStyle = pal.green; c.lineWidth = 2; c.globalAlpha = 0.45;
        c.beginPath(); c.arc(160, 160, 118, 0, Math.PI * 2); c.stroke();
        c.globalAlpha = 1;
        c.font = "800 10px Consolas, monospace"; c.textAlign = "center"; c.textBaseline = "middle";
        root._fests.forEach((f, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
          c.strokeStyle = "rgba(99,255,174,0.22)";
          c.beginPath(); c.moveTo(160, 160); c.lineTo(160 + Math.cos(a) * 118, 160 + Math.sin(a) * 118); c.stroke();
          c.fillStyle = f.n === nextF.n ? pal.gold : pal.cyan;
          c.fillText(f.n, 160 + Math.cos(a) * 138, 160 + Math.sin(a) * 138);
        });
        const curA = frac * Math.PI * 2 - Math.PI / 2;
        c.strokeStyle = pal.gold; c.lineWidth = 3;
        c.beginPath(); c.moveTo(160, 160); c.lineTo(160 + Math.cos(curA) * 108, 160 + Math.sin(curA) * 108); c.stroke();
        c.fillStyle = pal.gold; c.beginPath(); c.arc(160, 160, 6, 0, Math.PI * 2); c.fill();
      }
    },

    // #148 ISO-8601-WOCHEN- & ORDINAL-KALENDER + LIVE ISO-TIMESTAMP
    {
      id: "cal_iso_week",
      icon: "📋",
      cat: "calendars",
      world: 11,
      name: { de: "ISO-Wochen-Kalender", en: "ISO-8601 Week Date" },
      desc: {
        de: "Live tickender ISO-8601-Wochen-Zeitstempel (YYYY-Www-DTHH:MM:SS), Ordinaltag & Quartal.",
        en: "Live ticking ISO-8601 week timestamp (YYYY-Www-DTHH:MM:SS), ordinal day & quarter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._getIso = (d) => {
          const dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
          const dayNum = dt.getUTCDay() || 7;
          dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
          const yrStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
          const wk = Math.ceil((((dt - yrStart) / 86400000) + 1) / 7);
          return { iso: `${dt.getUTCFullYear()}-W${pad2(wk)}-${dayNum}`, wk, doy: getDayOfYear(d), tot: isLeapYear(d.getFullYear()) ? 366 : 365, q: Math.floor(d.getMonth() / 3) + 1 };
        };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ISO-8601 LIVE WEEK & ORDINAL TIMESTAMP" : "ISO-8601 LIVE WOCHEN- & ORDINAL-ZEITSTEMPEL"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">ISO 8601 LIVE</div>
            <div class="yc-big" id="iso-live" style="font-size:clamp(18px,3.2vw,32px)">–</div>
          </div>
          <div class="stats-grid" style="margin-bottom:10px">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "CALENDAR WEEK" : "KALENDERWOCHE"}</div><div class="stat-value" id="iso-kw">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "ORDINAL DAY" : "TAG IM JAHR"}</div><div class="stat-value" id="iso-doy">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "QUARTER" : "QUARTAL"}</div><div class="stat-value" id="iso-q">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CHECK ISO WEEK FOR ANY DATE" : "KALENDERWOCHE FÜR BELIEBIGES DATUM"}</div>
            <div class="oracle-row"><input type="date" id="iso-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px"><span class="radar-badge" id="iso-out">–</span></div>
          </div>
        `;
        root.querySelector("#iso-in").addEventListener("input", (e) => {
          if (!e.target.value) return;
          const r = root._getIso(new Date(e.target.value + "T12:00:00"));
          root.querySelector("#iso-out").textContent = `${r.iso} · Tag ${r.doy}/${r.tot}`;
        });
        const r0 = root._getIso(new Date());
        root.querySelector("#iso-out").textContent = `${r0.iso} (KW ${r0.wk})`;
      },
      update(root) {
        if (!root._getIso) return;
        const now = new Date(), r = root._getIso(now);
        root.querySelector("#iso-live").textContent = `${r.iso}T${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
        root.querySelector("#iso-kw").textContent = `KW ${r.wk}`;
        root.querySelector("#iso-doy").textContent = `${r.doy} / ${r.tot}`;
        root.querySelector("#iso-q").textContent = `Q${r.q}`;
      }
    },

    // #149 ECHTE FIBONACCI-FARBUHR (LIVE)
    {
      id: "cal_fibonacci_clock",
      icon: "🟧",
      cat: "calendars",
      world: 11,
      name: { de: "Fibonacci-Farbuhr", en: "Fibonacci Color Clock" },
      desc: {
        de: "5-Quadrate-Fibonacci-Uhr (1, 1, 2, 3, 5): Rot = Std., Grün = Min.×5, Blau = Beides – live!",
        en: "5-square Fibonacci Clock (1, 1, 2, 3, 5): Red = Hours, Green = Min×5, Blue = Both – live!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "FIBONACCI COLOR CLOCK (1 · 1 · 2 · 3 · 5)" : "FIBONACCI-FARBUHR (1 · 1 · 2 · 3 · 5)"}</div>
            <span class="radar-badge" id="fb-time">–</span>
          </div>
          <div class="cosmic-canvas-wrap" style="max-width:480px;margin:0 auto 10px">
            <canvas id="fb-cv" width="480" height="300" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="stat-sub" style="text-align:center">${isEn ? "🔴 Red = Hours · 🟢 Green = Minutes (×5) · 🔵 Blue = Both" : "🔴 Rot = Stunden · 🟢 Grün = Minuten (×5) · 🔵 Blau = Beides"}</div>
        `;
      },
      update(root) {
        const cv = root.querySelector("#fb-cv");
        if (!cv) return;
        const now = new Date();
        let h = now.getHours() % 12; if (h === 0) h = 12;
        const m5 = Math.floor(now.getMinutes() / 5);
        const decomp = (target) => { const vals = [5,3,2,1,1], u = [0,0,0,0,0]; let r = target; for (let i = 0; i < 5; i++) if (vals[i] <= r) { u[i] = 1; r -= vals[i]; } return u; };
        const uh = decomp(h), um = decomp(m5);
        const rects = [{ v:5,x:180,y:0,w:300,h:300 },{ v:3,x:0,y:120,w:180,h:180 },{ v:2,x:0,y:0,w:120,h:120 },{ v:1,x:120,y:0,w:60,h:60 },{ v:1,x:120,y:60,w:60,h:60 }];
        const c = cv.getContext("2d");
        c.clearRect(0, 0, 480, 300);
        c.font = "900 26px Consolas, monospace"; c.textAlign = "center"; c.textBaseline = "middle";
        rects.forEach((r, i) => {
          const isH = uh[i], isM = um[i];
          c.fillStyle = (isH && isM) ? "#3b82f6" : (isH ? "#ef4444" : (isM ? "#22c55e" : "#0b1713"));
          c.fillRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4);
          c.strokeStyle = "rgba(255,255,255,0.28)"; c.lineWidth = 2; c.strokeRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4);
          c.fillStyle = (isH || isM) ? "#fff" : "rgba(255,255,255,0.28)";
          c.fillText(String(r.v), r.x + r.w / 2, r.y + r.h / 2);
        });
        root.querySelector("#fb-time").textContent = `${h}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())} (H=${h}, M=${m5}×5)`;
      }
    },

    // #150 EWIGES WOCHENTAGS- & GEBURTSTAGS-ORAKEL + LIVE SEKUNDEN SEIT/BIS DATUM
    {
      id: "cal_weekday_oracle",
      icon: "🔮",
      cat: "calendars",
      world: 11,
      name: { de: "Ewiges Wochentags-Orakel", en: "Perpetual Weekday Oracle" },
      desc: {
        de: "Wochentag jedes Datums, live tickende Sekunden seit/bis dorthin & Wochenend-Geburtstage!",
        en: "Exact weekday of any date, live ticking seconds since/until & weekend birthdays!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const defDate = NC.state.meta.birthDate ? NC.state.meta.birthDate.slice(0, 10) : "1973-09-28";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PERPETUAL WEEKDAY & LIVE SECOND ORACLE" : "EWIGES WOCHENTAGS- & SEKUNDEN-ORAKEL"}</div></div>
          <div class="drawer-row" style="margin-bottom:10px;justify-content:flex-start">
            <input type="date" id="wo-in" class="field-input" value="${defDate}" style="max-width:200px">
          </div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker" id="wo-k">–</div>
            <div class="yc-big" id="wo-day" style="font-size:clamp(22px,3.6vw,34px)">–</div>
            <div class="mod-card-desc" id="wo-diff" style="margin-top:5px;color:var(--cyan);font-family:Consolas,monospace">–</div>
          </div>
          <div class="sub-title" style="margin-bottom:6px">${isEn ? "NEXT 5 YEARS THIS DATE FALLS ON SAT/SUN:" : "NÄCHSTE 5 JAHRE AUF SAMSTAG/SONNTAG:"}</div>
          <div class="seals-row" id="wo-we"></div>
        `;
        root.querySelector("#wo-in").addEventListener("input", () => this.update(root, ctx));
      },
      update(root, ctx) {
        const inp = root.querySelector("#wo-in");
        if (!inp || !inp.value) return;
        const isEn = ctx.lang() === "en";
        const d = new Date(inp.value + "T00:00:00");
        if (!Number.isFinite(d.getTime())) return;
        const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
        const absSec = Math.abs(diffSec);
        root.querySelector("#wo-k").textContent = d.toLocaleDateString(ctx.loc(), { day: "2-digit", month: "long", year: "numeric" });
        root.querySelector("#wo-day").textContent = d.toLocaleDateString(ctx.loc(), { weekday: "long" }).toUpperCase();
        root.querySelector("#wo-diff").textContent = diffSec >= 0
          ? `${isEn ? "Elapsed" : "Vergangen"}: ${ctx.fmtNum(absSec)} s (${ctx.fmtNum(Math.floor(absSec / 86400))} ${isEn ? "days" : "Tage"})`
          : `${isEn ? "Remaining" : "Verbleibend"}: ${ctx.fmtNum(absSec)} s`;

        const wrap = root.querySelector("#wo-we");
        if (wrap.dataset.forDate !== inp.value) {
          wrap.dataset.forDate = inp.value;
          wrap.textContent = "";
          const startY = new Date().getFullYear();
          let found = 0;
          for (let y = startY; y < startY + 30 && found < 5; y++) {
            const test = new Date(y, d.getMonth(), d.getDate(), 12, 0, 0);
            if (test.getDay() === 0 || test.getDay() === 6) {
              found++;
              const chip = document.createElement("span");
              chip.className = "seal-badge";
              chip.textContent = `${y} (${test.toLocaleDateString(ctx.loc(), { weekday: "short" })})`;
              wrap.appendChild(chip);
            }
          }
        }
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
