/* ==========================================================================
   NEON CHRONOS – Welt 15: 10 Astronomische, Wissenschaftliche & Tech-Kalender
                  (#181–#190) – ALLE mit eigener Live-Uhr / Echtzeit-Werten!
   100 % lokal, DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }
  function gregorianToJDN(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const y2 = y + 4800 - a;
    const m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  NC.ext.registerWorld([
    // #181 GPS-WOCHEN-KALENDER & GPS-SEKUNDE DER WOCHE
    {
      id: "cal_gps_week",
      icon: "🛰️",
      cat: "calendars",
      world: 15,
      name: { de: "GPS-Wochen-Kalender", en: "GPS Week & Rollover" },
      desc: {
        de: "GPS-Woche seit 6. Jan. 1980, live GPS-Sekunde der Woche (0–604.799) & 1024-Wochen-Rollover.",
        en: "GPS Week since Jan 6, 1980, live GPS Second of Week (0–604,799) & 1024-week rollover."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GPS WEEK CALENDAR + LIVE SECOND OF WEEK (SOW)" : "GPS-WOCHEN-KALENDER + LIVE-SEKUNDE DER WOCHE (SOW)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "GPS WEEK (EPOCH JAN 6, 1980)" : "GPS-WOCHE (EPOCHE 6. JAN. 1980)"}</div><div class="yc-big" id="gps-wk">–</div><div class="mod-card-desc" id="gps-roll" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "GPS SECOND OF WEEK (0–604,799)" : "GPS-SEKUNDE DER WOCHE (0–604.799)"}</div><div class="yc-big" id="gps-sow">–</div><div class="mod-card-desc" id="gps-tot" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="gps-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        // GPS Epoche: 6. Jan 1980 00:00:00 UTC + 18 Schaltsekunden (GPS-UTC Offset seit 2017)
        const gpsSec = Math.floor((now.getTime() - Date.UTC(1980, 0, 6, 0, 0, 0)) / 1000) + 18;
        const week = Math.floor(gpsSec / 604800);
        const sow = ((gpsSec % 604800) + 604800) % 604800;
        const epochNum = Math.floor(week / 1024);
        const week10 = week % 1024;
        root.querySelector("#gps-wk").textContent = `${isEn ? "Week" : "Woche"} ${ctx.fmtNum(week)}`;
        root.querySelector("#gps-roll").textContent = `10-Bit-Rollover #${epochNum} · ${isEn ? "Mod-1024:" : "Mod-1024:"} ${week10}/1023`;
        root.querySelector("#gps-sow").textContent = `${ctx.fmtNum(sow)} s`;
        root.querySelector("#gps-tot").textContent = `${isEn ? "Total GPS Seconds:" : "Gesamt-GPS-Sek.:"} ${ctx.fmtNum(gpsSec)} (+18 s Leap)`;
        root.querySelector("#gps-bar").style.width = (sow / 604800 * 100).toFixed(2) + "%";
      }
    },

    // #182 ASTRONOMISCHE STERNZEIT (GMST – TICKT SCHNELLER ALS SONNENZEIT!)
    {
      id: "cal_sidereal",
      icon: "🔭",
      cat: "calendars",
      world: 15,
      name: { de: "Astronomische Sternzeit", en: "Sidereal Time (GMST)" },
      desc: {
        de: "Ein Sterntag dauert nur 23h 56m 4,09s! Sieh live zu, wie die Sternzeit (GMST) schneller läuft als UTC.",
        en: "A sidereal day is only 23h 56m 4.09s! Watch Greenwich Mean Sidereal Time visibly outpace UTC."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GREENWICH MEAN SIDEREAL TIME (GMST) VS. SOLAR UTC" : "ASTRONOMISCHE STERNZEIT (GMST) VS. SONNENZEIT (UTC)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SIDEREAL TIME (GMST · 23h 56m 4s)" : "STERNZEIT (GMST · 23h 56m 4s)"}</div><div class="yc-big" id="sid-gmst">00:00:00</div><div class="mod-card-desc" id="sid-ra" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "SOLAR TIME (UTC · 24h 00m 00s)" : "SONNENZEIT (UTC · 24h 00m 00s)"}</div><div class="yc-big" id="sid-utc">00:00:00</div><div class="mod-card-desc" id="sid-days" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Every year has 366.24 sidereal rotations of Earth – exactly 1 more than solar days!" : "Die Erde dreht sich pro Jahr 366,24-mal um sich selbst – exakt 1 Sterntag mehr als Sonnentage!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        // JD ab J2000.0 (2000-01-01 12:00:00 UTC)
        const jd = now.getTime() / 86400000 + 2440587.5;
        const D = jd - 2451545.0;
        let gmstHours = (18.697374558 + 24.06570982441908 * D) % 24;
        if (gmstHours < 0) gmstHours += 24;
        const h = Math.floor(gmstHours);
        const m = Math.floor((gmstHours - h) * 60);
        const s = Math.floor(((gmstHours - h) * 60 - m) * 60);
        const deg = (gmstHours * 15).toFixed(2);
        const sidDaysSinceJ2000 = Math.floor(D * 1.00273790935);
        root.querySelector("#sid-gmst").textContent = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
        root.querySelector("#sid-ra").textContent = `${isEn ? "Vernal Equinox Angle:" : "Frühlingspunkt-Winkel:"} ${deg}°`;
        root.querySelector("#sid-utc").textContent = `${pad2(now.getUTCHours())}:${pad2(now.getUTCMinutes())}:${pad2(now.getUTCSeconds())}`;
        root.querySelector("#sid-days").textContent = `${ctx.fmtNum(sidDaysSinceJ2000)} ${isEn ? "sidereal days since J2000" : "Sterntage seit J2000"}`;
      }
    },

    // #183 LILIAN-DATUM (TAGE & SEKUNDEN SEIT DER GREGORIANISCHEN REFORM 1582)
    {
      id: "cal_lilian",
      icon: "⛪",
      cat: "calendars",
      world: 15,
      name: { de: "Lilian-Datum (ab 1582)", en: "Lilian Date (since 1582)" },
      desc: {
        de: "Zählt jeden Tag & jede Sekunde seit der Einführung unseres Gregorianischen Kalenders am 15. Okt. 1582.",
        en: "Counts every day & second since the Gregorian calendar began on October 15, 1582."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "LILIAN DATE · LIVE SECONDS SINCE GREGORIAN REFORM (1582)" : "LILIAN-DATUM · LIVE-SEKUNDEN SEIT DER KALENDERREFORM 1582"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "LILIAN DAY NUMBER (LD)" : "LILIAN-TAGESZAHL (LD)"}</div><div class="yc-big" id="lil-day">–</div><div class="mod-card-desc" id="lil-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "SECONDS SINCE OCT 15, 1582" : "SEKUNDEN SEIT 15. OKT. 1582"}</div><div class="yc-big" id="lil-sec" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" style="margin-top:4px">${isEn ? "Named after Luigi Lilio, inventor of the Gregorian reform" : "Benannt nach Luigi Lilio, dem Erfinder der Kalenderreform"}</div></div>
          </div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const jdn = gregorianToJDN(now.getFullYear(), now.getMonth() + 1, now.getDate());
        const ld = jdn - 2299160; // 15. Okt 1582 = LD 1
        const secSince1582 = Math.floor((now.getTime() - Date.UTC(1582, 9, 15, 0, 0, 0)) / 1000);
        const dayFrac = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400;
        root.querySelector("#lil-day").textContent = `LD ${ctx.fmtNum(ld)}`;
        root.querySelector("#lil-sub").textContent = `${isEn ? "Exact:" : "Exakt:"} ${(ld + dayFrac).toFixed(5)} · ${(ld / 365.2425).toFixed(2)} ${isEn ? "Gregorian Years" : "Gregorianische Jahre"}`;
        root.querySelector("#lil-sec").textContent = `${ctx.fmtNum(secSince1582)} s`;
      }
    },

    // #184 RATA DIE (RD – FORTLAUFENDE TAGE SEIT 0001-01-01)
    {
      id: "cal_rata_die",
      icon: "🔢",
      cat: "calendars",
      world: 15,
      name: { de: "Rata Die (seit Jahr 1)", en: "Rata Die (since Year 1)" },
      desc: {
        de: "Informatik-Kalenderstandard (Dershowitz & Reingold): fortlaufende Tage ab 1. Januar Jahr 1 + Nachkomma-Uhr.",
        en: "Computer science calendar standard: continuous day count since Jan 1, Year 1 + live fractional day."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "RATA DIE (RD) · CONTINUOUS DAY COUNT SINCE 0001-01-01" : "RATA DIE (RD) · FORTLAUFENDER TAG SEIT 01.01.0001"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">RATA DIE (RD)</div><div class="yc-big" id="rd-main">–</div><div class="mod-card-desc" id="rd-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE FRACTIONAL RD" : "LIVE DEZIMAL-RD"}</div><div class="yc-big" id="rd-frac" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="rd-sec" style="margin-top:4px">–</div></div>
          </div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const jdn = gregorianToJDN(now.getFullYear(), now.getMonth() + 1, now.getDate());
        const rd = jdn - 1721425; // 0001-01-01 = RD 1
        const secDay = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        const frac = secDay / 86400;
        const totSec = (rd - 1) * 86400 + secDay;
        root.querySelector("#rd-main").textContent = `RD ${ctx.fmtNum(rd)}`;
        root.querySelector("#rd-sub").textContent = `${isEn ? "Week" : "Woche"} ${ctx.fmtNum(Math.ceil(rd / 7))} · Mod-7 = ${rd % 7}`;
        root.querySelector("#rd-frac").textContent = `${rd}.${String(Math.floor(frac * 100000)).padStart(5, "0")}`;
        root.querySelector("#rd-sec").textContent = `${ctx.fmtNum(totSec)} s ${isEn ? "since Year 1" : "seit Jahr 1"}`;
      }
    },

    // #185 EXCEL-SERIENZAHL & WINDOWS NTFS FILETIME (100-NS-TICKS SEIT 1601)
    {
      id: "cal_excel_filetime",
      icon: "💻",
      cat: "calendars",
      world: 15,
      name: { de: "Excel- & Windows-Zeit", en: "Excel Serial & FILETIME" },
      desc: {
        de: "Live Excel-Seriennummer (seit 1900 inkl. Lotus-1-2-3-Bug!) & Windows 100-Nanosekunden-Ticks seit 1601.",
        en: "Live Excel serial date (since 1900 incl. the Lotus 1-2-3 leap bug!) & Windows 100-ns FILETIME ticks."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "EXCEL SERIAL DATE & WINDOWS NTFS FILETIME (LIVE)" : "EXCEL-SERIENZAHL & WINDOWS NTFS FILETIME (LIVE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "EXCEL SERIAL (SINCE 1900)" : "EXCEL-SERIENZAHL (SEIT 1900)"}</div><div class="yc-big" id="ex-serial" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" style="margin-top:4px;color:var(--cyan)">${isEn ? "Includes the famous fake Feb 29, 1900 bug!" : "Inkl. dem berühmten Phantom-29. Feb. 1900!"}</div></div>
            <div class="yc-card"><div class="yc-kicker">WINDOWS NTFS FILETIME (100 ns)</div><div class="yc-big" id="ex-ft" style="font-size:clamp(14px,2vw,18px)">–</div><div class="mod-card-desc" id="ex-mac" style="margin-top:4px">–</div></div>
          </div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        // Excel Epoch: 1899-12-30 00:00 Local
        const excelSerial = (now.getTime() - now.getTimezoneOffset() * 60000) / 86400000 + 25569;
        // Windows FILETIME: 100-ns ticks since 1601-01-01 UTC
        const filetime = (BigInt(now.getTime()) + 11644473600000n) * 10000n;
        // Apple Cocoa / Swift Epoch: seconds since 2001-01-01 UTC
        const appleSec = Math.floor((now.getTime() - Date.UTC(2001, 0, 1)) / 1000);
        root.querySelector("#ex-serial").textContent = excelSerial.toFixed(6);
        root.querySelector("#ex-ft").textContent = filetime.toString();
        root.querySelector("#ex-mac").textContent = `Apple/macOS Epoch (2001): ${ctx.fmtNum(appleSec)} s`;
      }
    },

    // #186 JUPITER- & SATURN-KALENDER (TURBO-TAGESUHREN: 9h 55m & 10h 33m!)
    {
      id: "cal_jovian_saturn",
      icon: "🪐",
      cat: "calendars",
      world: 15,
      name: { de: "Jupiter- & Saturn-Zeit", en: "Jupiter & Saturn Clocks" },
      desc: {
        de: "Riesenjahre (11,86 & 29,45 Erdjahre) treffen auf Turbo-Tage (9h 55m & 10h 33m) – zwei live Planetenuhren!",
        en: "Giant years (11.86 & 29.45 Earth years) meet turbo days (9h 55m & 10h 33m) – two live planet clocks!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "JUPITER & SATURN PLANETARY CALENDARS + FAST-SPIN CLOCKS" : "JUPITER- & SATURN-KALENDER + TURBO-ROTATIONSUHREN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">🟠 JUPITER (9h 55m 30s ${isEn ? "DAY" : "TAG"})</div><div class="yc-big" id="jup-clock">00:00:00</div><div class="mod-card-desc" id="jup-yr" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">🪐 SATURN (10h 33m 38s ${isEn ? "DAY" : "TAG"})</div><div class="yc-big" id="sat-clock">00:00:00</div><div class="mod-card-desc" id="sat-yr" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Both gas giants spin more than twice as fast as Earth – watch their local hours race by!" : "Beide Gasriesen drehen sich über doppelt so schnell wie die Erde – 1 Jupiterjahr hat über 10.475 Jupitertage!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const secJ2000 = (now.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 1000;
        // Jupiter: Tag = 35730 s, Jahr = 11.8618 * 31557600 s
        const jDayLen = 35730, jYrLen = 11.8618 * 31557600;
        const jSecInDay = ((secJ2000 % jDayLen) + jDayLen) % jDayLen;
        const jH = Math.floor(jSecInDay / 3600), jM = Math.floor((jSecInDay % 3600) / 60), jS = Math.floor(jSecInDay % 60);
        const jYr = Math.floor(secJ2000 / jYrLen) + 1;
        const jSol = Math.floor(((secJ2000 % jYrLen) + jYrLen) % jYrLen / jDayLen) + 1;
        // Saturn: Tag = 38018 s, Jahr = 29.4571 * 31557600 s
        const sDayLen = 38018, sYrLen = 29.4571 * 31557600;
        const sSecInDay = ((secJ2000 % sDayLen) + sDayLen) % sDayLen;
        const sH = Math.floor(sSecInDay / 3600), sM = Math.floor((sSecInDay % 3600) / 60), sS = Math.floor(sSecInDay % 60);
        const sYr = Math.floor(secJ2000 / sYrLen) + 1;
        const sSol = Math.floor(((secJ2000 % sYrLen) + sYrLen) % sYrLen / sDayLen) + 1;

        root.querySelector("#jup-clock").textContent = `${pad2(jH)}:${pad2(jM)}:${pad2(jS)}`;
        root.querySelector("#jup-yr").textContent = `${isEn ? "Jovian Year" : "Jupiterjahr"} ${jYr} (J2000) · ${isEn ? "Day" : "Tag"} ${ctx.fmtNum(jSol)}/10.476`;
        root.querySelector("#sat-clock").textContent = `${pad2(sH)}:${pad2(sM)}:${pad2(sS)}`;
        root.querySelector("#sat-yr").textContent = `${isEn ? "Saturnian Year" : "Saturnjahr"} ${sYr} (J2000) · ${isEn ? "Day" : "Tag"} ${ctx.fmtNum(sSol)}/24.491`;
      }
    },

    // #187 VENUS- & MERKUR-KALENDER (WO EIN TAG LÄNGER IST ALS EIN JAHR!)
    {
      id: "cal_venus_mercury",
      icon: "🔥",
      cat: "calendars",
      world: 15,
      name: { de: "Venus- & Merkur-Paradoxon", en: "Venus & Mercury Paradox" },
      desc: {
        de: "Zeitrechnung verkehrt herum: Auf der Venus dauert ein Tag (243d) länger als ein ganzes Jahr (224,7d)!",
        en: "Upside-down timekeeping: On Venus, one sidereal day (243d) is longer than an entire year (224.7d)!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "VENUS & MERCURY CALENDAR · DAYS LONGER THAN YEARS" : "VENUS- & MERKUR-KALENDER · TAGE LÄNGER ALS JAHRE"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">💛 VENUS (${isEn ? "YEAR 224.7d · DAY 243d" : "JAHR 224,7 T. · TAG 243 T."})</div><div class="yc-big" id="ven-main" style="font-size:clamp(16px,2.4vw,21px)">–</div><div class="mod-card-desc" id="ven-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">☿ ${isEn ? "MERCURY (YEAR 88d · SOLAR DAY 176d)" : "MERKUR (JAHR 88 T. · SONNENTAG 176 T.)"}</div><div class="yc-big" id="mer-main" style="font-size:clamp(16px,2.4vw,21px)">–</div><div class="mod-card-desc" id="mer-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "On Mercury, a single sunrise-to-sunrise day lasts EXACTLY 2 Mercury years! And Venus spins backwards (retrograde)." : "Auf dem Merkur dauert ein einziger Sonnentag exakt 2 Merkurjahre – und auf der Venus geht die Sonne im Westen auf!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const daysJ2000 = (now.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;
        const vYr = daysJ2000 / 224.701, vDay = daysJ2000 / 116.75; // Venus-Sonnentag 116.75d, siderisch 243.02d
        const mYr = daysJ2000 / 87.969, mDay = daysJ2000 / 175.938;
        const vPct = ((vYr % 1) * 100).toFixed(4);
        const mPct = ((mYr % 1) * 100).toFixed(4);
        root.querySelector("#ven-main").textContent = `${isEn ? "Year" : "Jahr"} ${Math.floor(vYr)} · ${vPct} %`;
        root.querySelector("#ven-sub").textContent = `${isEn ? "Solar Day" : "Sonnentag"} #${Math.floor(vDay)} (${((vDay % 1) * 100).toFixed(3)} %) · Retrograde`;
        root.querySelector("#mer-main").textContent = `${isEn ? "Year" : "Jahr"} ${Math.floor(mYr)} · ${mPct} %`;
        root.querySelector("#mer-sub").textContent = `${isEn ? "Solar Day" : "Sonnentag"} #${Math.floor(mDay)} (${((mDay % 1) * 100).toFixed(3)} %)`;
      }
    },

    // #188 27 MONDHÄUSER (NAKSHATRAS – LIVE MONDLÄNGE 0°–360°)
    {
      id: "cal_nakshatras",
      icon: "🌙",
      cat: "calendars",
      world: 15,
      name: { de: "27 Mondhäuser (Nakshatras)", en: "27 Lunar Mansions" },
      desc: {
        de: "Indische & asiatische Mond-Stationen (je 13°20'): live Ekliptik-Position des Mondes & Countdown zum nächsten Haus.",
        en: "Vedic 27 Lunar Mansions (13°20' each): live lunar ecliptic longitude & countdown to the next mansion."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "27 VEDIC LUNAR MANSIONS (NAKSHATRAS) · LIVE ORBIT" : "27 MONDHÄUSER (NAKSHATRAS) · LIVE-MONDBAHN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "CURRENT LUNAR MANSION" : "AKTUELLES MONDHAUS"}</div><div class="yc-big" id="nak-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="nak-deg" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT MANSION TRANSIT IN" : "WECHSEL ZUM NÄCHSTEN HAUS IN"}</div><div class="yc-big" id="nak-cd">–</div><div class="mod-card-desc" id="nak-next" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="nak-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const names = [
          "Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha",
          "Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha",
          "Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"
        ];
        // Siderischer Monat: 27.321661 Tage; mittlere siderische Mondlänge (Ayanamsa ~24.2°)
        const dJ2000 = (now.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;
        const tropLon = (218.316 + 13.176396 * dJ2000) % 360;
        const sidLon = ((tropLon - 24.2) % 360 + 360) % 360;
        const span = 360 / 27;
        const idx = Math.floor(sidLon / span) % 27;
        const pctInNak = ((sidLon % span) / span) * 100;
        const remDeg = span - (sidLon % span);
        const remSec = Math.max(0, Math.floor((remDeg / 13.176396) * 86400));
        root.querySelector("#nak-main").textContent = `#${idx + 1} ${names[idx]}`;
        root.querySelector("#nak-deg").textContent = `${isEn ? "Sidereal Moon Longitude:" : "Siderische Mondlänge:"} ${sidLon.toFixed(3)}° (${pctInNak.toFixed(1)} %)`;
        root.querySelector("#nak-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#nak-next").textContent = `${isEn ? "Next:" : "Nächstes:"} #${((idx + 1) % 27) + 1} ${names[(idx + 1) % 27]}`;
        root.querySelector("#nak-bar").style.width = pctInNak.toFixed(2) + "%";
      }
    },

    // #189 SONNENFLECKEN-ZYKLUS 25 (11-JAHRE-SCHWABE-ZYKLUS)
    {
      id: "cal_solar_cycle",
      icon: "🌋",
      cat: "calendars",
      world: 15,
      name: { de: "Sonnenzyklus 25", en: "Solar Cycle 25 Tracker" },
      desc: {
        de: "Der 11-Jahre-Magnetzyklus unserer Sonne (Start Dez. 2019) – mit Live-Sekunden & Aktivitäts-Phase.",
        en: "Our Sun's 11-year Schwabe sunspot cycle (started Dec 2019) – with live seconds & activity phase."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SOLAR CYCLE 25 (11-YEAR SCHWABE CYCLE) · LIVE TRACKER" : "SONNENZYKLUS 25 (11-JAHRE-SCHWABE-ZYKLUS) · LIVE"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SOLAR CYCLE 25 PROGRESS" : "FORTSCHRITT SONNENZYKLUS 25"}</div><div class="yc-big" id="sc25-pct">–</div><div class="mod-card-desc" id="sc25-phase" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "ELAPSED SECONDS SINCE DEC 2019" : "VERGANGENE SEKUNDEN SEIT DEZ. 2019"}</div><div class="yc-big" id="sc25-sec" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="sc25-rot" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="sc25-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const start = Date.UTC(2019, 11, 1, 0, 0, 0);
        const cycleSec = 11 * 365.2425 * 86400;
        const elapsed = Math.max(0, Math.floor((now.getTime() - start) / 1000));
        const pct = Math.min(100, (elapsed / cycleSec) * 100);
        // Carrington-Rotation der Sonne (~27.2753 Tage, #1 begann 9. Nov 1853)
        const carr = Math.floor((now.getTime() - Date.UTC(1853, 10, 9)) / (27.2753 * 86400000)) + 1;
        const phase = pct < 35
          ? (isEn ? "Ascending Phase (Rising Aurora Activity)" : "Ansteigende Phase (Mehr Polarlichter)")
          : pct < 60
            ? (isEn ? "Solar Maximum Window (Peak Sunspots!)" : "Sonnenmaximum-Fenster (Hohe Aktivität!)")
            : (isEn ? "Declining Phase toward Cycle 26 (~2030)" : "Abklingende Phase Richtung Zyklus 26 (~2030)");
        root.querySelector("#sc25-pct").textContent = `${pct.toFixed(4)} %`;
        root.querySelector("#sc25-phase").textContent = phase;
        root.querySelector("#sc25-sec").textContent = `${ctx.fmtNum(elapsed)} s`;
        root.querySelector("#sc25-rot").textContent = `Carrington ${isEn ? "Solar Rotation" : "Sonnenrotation"} #${ctx.fmtNum(carr)}`;
        root.querySelector("#sc25-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #190 GEOLOGISCHER ERDZEITALTER-KOMPASS (ÄON → ÄRA → EPOCHE)
    {
      id: "cal_geologic",
      icon: "🦕",
      cat: "calendars",
      world: 15,
      name: { de: "Geologischer Tiefen-Kal.", en: "Geologic Deep-Time Cal." },
      desc: {
        de: "Deine genaue Adresse in 4,54 Mrd. Jahren Erdgeschichte (Phanerozoikum → Känozoikum → Holozän) + Live-Tick!",
        en: "Your exact address in 4.54 billion years of Earth history (Phanerozoic → Cenozoic → Holocene) + live tick!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GEOLOGIC DEEP-TIME CALENDAR (4.54 BILLION YEARS)" : "GEOLOGISCHER TIEFENZEIT-KALENDER (4,54 MRD. JAHRE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "CURRENT GEOLOGIC ADDRESS" : "AKTUELLE GEOLOGISCHE ADRESSE"}</div><div class="yc-big" id="geo-main" style="font-size:clamp(15px,2.2vw,20px)">–</div><div class="mod-card-desc" id="geo-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "EARTH HISTORY AS 24-HOUR DAY" : "ERDGESCHICHTE ALS 24-STD.-TAG"}</div><div class="yc-big" id="geo-clock">23:59:59</div><div class="mod-card-desc" id="geo-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc" id="geo-info">–</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        // Meghalayum (spätes Holozän) begann vor ~4250 Jahren (~2250 v. Chr.)
        const secMegh = Math.floor((now.getTime() - Date.UTC(-2250, 0, 1)) / 1000);
        const secHolocene = Math.floor((now.getTime() - Date.UTC(-9700, 0, 1)) / 1000);
        root.querySelector("#geo-main").textContent = isEn
          ? "Phanerozoic · Cenozoic · Quaternary"
          : "Phanerozoikum · Känozoikum · Quartär";
        root.querySelector("#geo-sub").textContent = isEn
          ? "Epoch: Holocene · Age: Meghalayan (started 4,250 yrs ago)"
          : "Epoche: Holozän · Stufe: Meghalayum (seit 4.250 Jahren)";
        root.querySelector("#geo-clock").textContent = `23:59:59.${String(999 - (now.getSeconds() % 2)).padStart(3, "9")}`;
        root.querySelector("#geo-sec").textContent = `${isEn ? "Holocene:" : "Holozän:"} ${ctx.fmtNum(secHolocene)} s`;
        root.querySelector("#geo-info").textContent = isEn
          ? `Meghalayan Age live: ${ctx.fmtNum(secMegh)} seconds elapsed. All of human recorded history fits in the final 0.1 seconds of Earth's 24h day!`
          : `Meghalayum live: ${ctx.fmtNum(secMegh)} Sekunden vergangen. Die gesamte Menschheitsgeschichte passt in die letzten 0,1 Sekunden des Erd-Tages!`;
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
