/* ==========================================================================
   NEON CHRONOS – Welt 12: 10 Antike & Historische Kalender (#151–#160)
   ALLE mit eigener Live-Uhr / Echtzeit-Anzeige!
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

  // Exakte Gregorianisch -> Julian Day Number (JDN, 12:00 UTC)
  function gregorianToJDN(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const y2 = y + 4800 - a;
    const m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  // Exakte JDN -> Julianischer Kalender (Alter Stil)
  function jdnToJulian(jdn) {
    const c = jdn + 32082;
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 3 - 12 * Math.floor(m / 10);
    const year = d - 4800 + Math.floor(m / 10);
    return { year, month, day };
  }

  function safeZoneClock(date, timeZone, fallbackOffsetMin) {
    try {
      return new Intl.DateTimeFormat("de-DE", {
        timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(date);
    } catch {
      const shifted = new Date(date.getTime() + fallbackOffsetMin * 60000);
      return `${pad2(shifted.getUTCHours())}:${pad2(shifted.getUTCMinutes())}:${pad2(shifted.getUTCSeconds())}`;
    }
  }

  function localClock(date) {
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }

  NC.ext.registerWorld([
    // #151 JULIANISCHER KALENDER (ALTER STIL)
    {
      id: "cal_julian_old",
      icon: "📜",
      cat: "calendars",
      world: 12,
      name: { de: "Julianischer Kalender", en: "Julian Calendar (OS)" },
      desc: {
        de: "Der klassische Kalender von Julius Cäsar (Alter Stil, heute 13 Tage zurück) + Live-Uhr.",
        en: "Julius Caesar's Old Style calendar (13 days behind Gregorian today) + live clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const monthsDe = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
        const monthsEn = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        root._calcJul = (d) => {
          const jdn = gregorianToJDN(d.getFullYear(), d.getMonth() + 1, d.getDate());
          const j = jdnToJulian(jdn);
          const diff = jdn - gregorianToJDN(j.year, j.month, j.day);
          return {
            main: `${j.day}. ${(isEn ? monthsEn : monthsDe)[j.month - 1]} ${j.year}`,
            diff,
            jdn
          };
        };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "JULIAN CALENDAR (OLD STYLE) + LIVE CLOCK" : "JULIANISCHER KALENDER (ALTER STIL) + LIVE-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "JULIAN DATE (O.S.)" : "JULIANISCHES DATUM"}</div><div class="yc-big" id="jul-main" style="font-size:clamp(16px,2.5vw,24px)">–</div><div class="mod-card-desc" id="jul-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · JULIAN DAY" : "LIVE-UHR · JULIAN DAY"}</div><div class="yc-big" id="jul-clock">00:00:00</div><div class="mod-card-desc" id="jul-jdn" style="margin-top:4px">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT GREGORIAN → JULIAN" : "GREGORIANISCH → JULIANISCH UMRECHNEN"}</div>
            <div class="oracle-row"><input type="date" id="jul-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px"><span class="radar-badge" id="jul-conv">–</span></div>
          </div>
        `;
        root.querySelector("#jul-in").addEventListener("input", (e) => {
          if (e.target.value) root.querySelector("#jul-conv").textContent = root._calcJul(new Date(e.target.value + "T12:00:00")).main;
        });
        root.querySelector("#jul-conv").textContent = root._calcJul(new Date()).main;
      },
      update(root, ctx) {
        if (!root._calcJul) return;
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const cur = root._calcJul(now);
        const dayFrac = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400;
        root.querySelector("#jul-main").textContent = cur.main;
        root.querySelector("#jul-sub").textContent = isEn
          ? `${cur.diff} days behind Gregorian (14 days from year 2100)`
          : `${cur.diff} Tage hinter Gregorianisch (ab 2100: 14 Tage)`;
        root.querySelector("#jul-clock").textContent = localClock(now);
        root.querySelector("#jul-jdn").textContent = `JD ${(cur.jdn - 0.5 + dayFrac).toFixed(5)}`;
      }
    },

    // #152 ALTÄGYPTISCHES WANDELJAHR + KLEPSYDRA-WASSERUHR
    {
      id: "cal_egyptian",
      icon: "🐪",
      cat: "calendars",
      world: 12,
      name: { de: "Altägyptischer Kalender", en: "Ancient Egyptian Cal." },
      desc: {
        de: "365-Tage-Wandeljahr (Achet, Peret, Schemu + 5 Epagomenen) & antike 12/12-Klepsydra-Uhr.",
        en: "365-day wandering year (Akhet, Peret, Shemu + 5 Epagomenae) & live 12/12 water clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ANCIENT EGYPTIAN WANDERING YEAR + CLEPSYDRA CLOCK" : "ALTÄGYPTISCHES WANDELJAHR + KLEPSYDRA-WASSERUHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "EGYPTIAN DATE (ERA NABONASSAR)" : "ÄGYPTISCHES DATUM (ÄRA NABONASSAR)"}</div><div class="yc-big" id="egy-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="egy-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "CLEPSYDRA (12 DAY / 12 NIGHT HRS)" : "KLEPSYDRA (12 TAG- / 12 NACHTSTD.)"}</div><div class="yc-big" id="egy-clock">–</div><div class="mod-card-desc" id="egy-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="egy-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const jdn = gregorianToJDN(now.getFullYear(), now.getMonth() + 1, now.getDate());
        const daysSince = jdn - 1448638; // 26. Feb 747 v. Chr. (Ära Nabonassar)
        const year = Math.floor(daysSince / 365) + 1;
        const doy = ((daysSince % 365) + 365) % 365;
        const months = ["Thoth","Phaophi","Athyr","Choiak","Tybi","Mechir","Phamenoth","Pharmuthi","Pachons","Payni","Epiphi","Mesore"];
        const seasons = isEn
          ? ["Akhet (Inundation)", "Peret (Emergence)", "Shemu (Harvest)"]
          : ["Achet (Überschwemmung)", "Peret (Aussaat)", "Schemu (Ernte)"];
        const epag = ["Osiris","Horus","Seth","Isis","Nephthys"];
        let main, sub;
        if (doy >= 360) {
          main = `${isEn ? "Epagomenal Day" : "Epagomenentag"} ${doy - 359} (${epag[doy - 360]})`;
          sub = `${isEn ? "Year" : "Jahr"} ${year} · ${isEn ? "5 Days Outside Time" : "5 Tage außerhalb der Zeit"}`;
        } else {
          const m = Math.floor(doy / 30), day = (doy % 30) + 1;
          main = `${day}. ${months[m]} · ${isEn ? "Year" : "Jahr"} ${year}`;
          sub = seasons[Math.floor(m / 4)];
        }
        const h = now.getHours(), min = now.getMinutes(), sec = now.getSeconds();
        const isDay = h >= 6 && h < 18;
        const hrNum = isDay ? (h - 6 + 1) : ((h >= 18 ? h - 18 : h + 6) + 1);
        root.querySelector("#egy-main").textContent = main;
        root.querySelector("#egy-sub").textContent = sub;
        root.querySelector("#egy-clock").textContent = `${isDay ? "☀️" : "🌙"} ${toRoman(hrNum)} · ${pad2(min)}:${pad2(sec)}`;
        root.querySelector("#egy-sec").textContent = `${isEn ? (isDay ? "Day Hour" : "Night Hour") : (isDay ? "Tagesstunde" : "Nachtstunde")} ${hrNum}/12 · ${isEn ? "Cairo" : "Kairo"} ${safeZoneClock(now, "Africa/Cairo", 120)}`;
        root.querySelector("#egy-bar").style.width = ((doy + 1) / 365 * 100).toFixed(2) + "%";
      }
    },

    // #153 ATTISCHER KALENDER & OLYMPIADEN-ZÄHLUNG
    {
      id: "cal_attic",
      icon: "🏛️",
      cat: "calendars",
      world: 12,
      name: { de: "Attischer Kalender", en: "Ancient Attic Calendar" },
      desc: {
        de: "Antikes Athen: Olympiaden-Zählung seit 776 v. Chr., Mondmonate (Hekatombaion…) + Athen-Uhr.",
        en: "Ancient Athens: Olympiad count since 776 BC, lunar months (Hekatombaion…) + Athens clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ANCIENT ATTIC CALENDAR & OLYMPIAD COUNT" : "ATTISCHER KALENDER & OLYMPIADEN-ZÄHLUNG"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "OLYMPIAD & ATTIC MONTH" : "OLYMPIADE & ATTISCHER MONAT"}</div><div class="yc-big" id="att-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="att-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE ATHENS TIME" : "LIVE-ZEIT ATHEN"}</div><div class="yc-big" id="att-clock">00:00:00</div><div class="mod-card-desc" id="att-moon" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc" id="att-info">–</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        // Attisches Jahr beginnt nach Sommersonnenwende (~Juli)
        const y = now.getFullYear();
        const atticStartYear = now.getMonth() >= 6 ? y : y - 1;
        const yearsSince776 = atticStartYear + 775; // 776 v. Chr. = Olympiade 1, Jahr 1
        const olympiad = Math.floor(yearsSince776 / 4) + 1;
        const olYear = (yearsSince776 % 4) + 1;
        const months = ["Hekatombaion","Metageitnion","Boedromion","Pyanepsion","Maimakterion","Poseideon","Gamelion","Anthesterion","Elaphebolion","Munychion","Thargelion","Skirophorion"];
        const mIdx = (now.getMonth() + 6) % 12;
        const synodic = 29.53058867;
        const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
        const lunDay = Math.floor((((now.getTime() - refNewMoon) / 86400000 % synodic) + synodic) % synodic) + 1;
        const decadeName = lunDay <= 10 ? (isEn ? "Waxing Decade" : "Aufgehende Dekade") : lunDay <= 20 ? (isEn ? "Mid-Month Decade" : "Mittlere Dekade") : (isEn ? "Waning Decade" : "Abnehmende Dekade");
        root.querySelector("#att-main").textContent = `${lunDay}. ${months[mIdx]}`;
        root.querySelector("#att-sub").textContent = `${isEn ? "Olympiad" : "Olympiade"} ${olympiad} (${toRoman(olympiad)}), ${isEn ? "Year" : "Jahr"} ${olYear}/4`;
        root.querySelector("#att-clock").textContent = safeZoneClock(now, "Europe/Athens", 120);
        root.querySelector("#att-moon").textContent = `${decadeName} · ${isEn ? "Lunar Day" : "Mondtag"} ${lunDay}/30`;
        root.querySelector("#att-info").textContent = isEn
          ? `Counting 4-year Olympiad cycles since the first ancient Olympic Games in 776 BC.`
          : `Zählt 4-Jahres-Olympiaden seit den ersten antiken Olympischen Spielen 776 v. Chr.`;
      }
    },

    // #154 BABYLONISCHER KALENDER & BASIS-60-UHR (BERU / USH / GAR)
    {
      id: "cal_babylonian",
      icon: "🧱",
      cat: "calendars",
      world: 12,
      name: { de: "Babylonischer Kalender", en: "Babylonian Calendar" },
      desc: {
        de: "Mesopotamische Mondmonate (Nisanu–Addaru) & live Sexagesimal-Uhr (12 Beru · 30 Ush · 60 Gar).",
        en: "Mesopotamian lunar months (Nisanu–Addaru) & live base-60 clock (12 Beru · 30 Ush · 60 Gar)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "BABYLONIAN CALENDAR + BASE-60 SEXAGESIMAL CLOCK" : "BABYLONISCHER KALENDER + BASIS-60-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "BABYLONIAN MONTH & LUNAR DAY" : "BABYLONISCHER MONAT & MONDTAG"}</div><div class="yc-big" id="bab-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="bab-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "SEXAGESIMAL CLOCK (BERU:USH:GAR)" : "BASIS-60-UHR (BERU:USH:GAR)"}</div><div class="yc-big" id="bab-clock">00:00:00</div><div class="mod-card-desc" id="bab-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "1 Beru = 2 hours · 1 Ush = 4 minutes (1° Earth rotation) · 1 Gar = 4 seconds." : "1 Beru = 2 Stunden · 1 Ush = 4 Minuten (1° Erddrehung) · 1 Gar = 4 Sekunden."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const months = ["Nisanu","Ayyaru","Simanu","Du'uzu","Abu","Ululu","Tashritu","Arahsamna","Kislimu","Tebetu","Shabatu","Addaru"];
        const mIdx = (now.getMonth() + 9) % 12; // Nisanu ~ März/April
        const synodic = 29.53058867;
        const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
        const lunDay = Math.floor((((now.getTime() - refNewMoon) / 86400000 % synodic) + synodic) % synodic) + 1;
        const seleucidYear = now.getFullYear() + 311 + (now.getMonth() >= 3 ? 1 : 0);
        const secDay = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        const beru = Math.floor(secDay / 7200);
        const ush = Math.floor((secDay % 7200) / 240);
        const gar = Math.floor((secDay % 240) / 4);
        const subGar = secDay % 4;
        root.querySelector("#bab-main").textContent = `${lunDay}. ${months[mIdx]}`;
        root.querySelector("#bab-sub").textContent = `${isEn ? "Seleucid Era" : "Seleukidische Ära"} ${seleucidYear} · ${isEn ? "Baghdad" : "Bagdad"} ${safeZoneClock(now, "Asia/Baghdad", 180)}`;
        root.querySelector("#bab-clock").textContent = `${pad2(beru)}:${pad2(ush)}:${pad2(gar)}.${subGar}`;
        root.querySelector("#bab-sec").textContent = `${ctx.fmtNum(Math.floor(secDay / 4))} / 21.600 Gar`;
      }
    },

    // #155 AZTEKISCHER KALENDER (XIUHPOHUALLI + TONALPOHUALLI)
    {
      id: "cal_aztec",
      icon: "☀️",
      cat: "calendars",
      world: 12,
      name: { de: "Aztekischer Kalender", en: "Aztec Sun Stone Cal." },
      desc: {
        de: "260-Tage-Tonalpohualli (13×20 Zeichen), 365-Tage-Xiuhpohualli, 52-Jahre-Zyklus + Live-Uhr.",
        en: "260-day Tonalpohualli (13×20 signs), 365-day Xiuhpohualli, 52-year bundle + live clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "AZTEC CALENDAR (TONALPOHUALLI & XIUHPOHUALLI)" : "AZTEKISCHER KALENDER (TONALPOHUALLI & XIUHPOHUALLI)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">TONALPOHUALLI (260 ${isEn ? "DAYS" : "TAGE"})</div><div class="yc-big" id="az-tona" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="az-xiuh" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "MEXICO CITY LIVE · DAY SECONDS" : "MEXIKO-STADT LIVE · TAGES-SEKUNDEN"}</div><div class="yc-big" id="az-clock">00:00:00</div><div class="mod-card-desc" id="az-bundle" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="az-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const jdn = gregorianToJDN(now.getFullYear(), now.getMonth() + 1, now.getDate());
        // Korrelation nach Caso (Tenochtitlan fiel am 13. Aug 1521 jul. = JDN 2276827 = 1 Coatl)
        const signs = [
          ["Cipactli","Kaiman","Alligator"],["Ehecatl","Wind","Wind"],["Calli","Haus","House"],["Cuetzpallin","Eidechse","Lizard"],
          ["Coatl","Schlange","Serpent"],["Miquiztli","Tod","Death"],["Mazatl","Hirsch","Deer"],["Tochtli","Kaninchen","Rabbit"],
          ["Atl","Wasser","Water"],["Itzcuintli","Hund","Dog"],["Ozomahtli","Affe","Monkey"],["Malinalli","Gras","Grass"],
          ["Acatl","Schilf","Reed"],["Ocelotl","Jaguar","Jaguar"],["Cuauhtli","Adler","Eagle"],["Cozcacuauhtli","Geier","Vulture"],
          ["Ollin","Bewegung","Movement"],["Tecpatl","Feuerstein","Flint"],["Quiahuitl","Regen","Rain"],["Xochitl","Blume","Flower"]
        ];
        const veintenas = ["Atlcahualo","Tlacaxipehualiztli","Tozoztontli","Huey Tozoztli","Toxcatl","Etzalcualiztli","Tecuilhuitontli","Huey Tecuilhuitl","Tlaxochimaco","Xocotl Huetzi","Ochpaniztli","Teotleco","Tepeilhuitl","Quecholli","Panquetzaliztli","Atemoztli","Tititl","Izcalli"];
        const diff = jdn - 2276827;
        const tNum = (((diff) % 13) + 13) % 13 + 1;
        const tSignIdx = (((diff + 4) % 20) + 20) % 20;
        const xDay = (((diff + 190) % 365) + 365) % 365;
        const xiuhStr = xDay >= 360
          ? `Nemontemi ${xDay - 359}/5`
          : `${(xDay % 20) + 1}. ${veintenas[Math.floor(xDay / 20)]}`;
        const yearBearers = ["Tochtli","Acatl","Tecpatl","Calli"];
        const yNum = (((now.getFullYear() - 1519) % 13) + 13) % 13 + 1;
        const ySign = yearBearers[(((now.getFullYear() - 1519) % 4) + 4) % 4];
        const secDay = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        root.querySelector("#az-tona").textContent = `${tNum} ${signs[tSignIdx][0]} (${isEn ? signs[tSignIdx][2] : signs[tSignIdx][1]})`;
        root.querySelector("#az-xiuh").textContent = `Xiuhpohualli: ${xiuhStr} · ${isEn ? "Year" : "Jahr"} ${yNum} ${ySign}`;
        root.querySelector("#az-clock").textContent = safeZoneClock(now, "America/Mexico_City", -360);
        root.querySelector("#az-bundle").textContent = `${ctx.fmtNum(secDay)} / 86.400 s · 52-${isEn ? "Yr Cycle" : "J.-Zyklus"} (${((now.getFullYear() - 1507) % 52 + 52) % 52 + 1}/52)`;
        root.querySelector("#az-bar").style.width = ((xDay + 1) / 365 * 100).toFixed(2) + "%";
      }
    },

    // #156 BYZANTINISCHE WELTÄRA (ETOS KOSMOU)
    {
      id: "cal_byzantine",
      icon: "👑",
      cat: "calendars",
      world: 12,
      name: { de: "Byzantinische Weltära", en: "Byzantine World Era" },
      desc: {
        de: "Etos Kosmou seit 5509 v. Chr., Neujahr am 1. September, Indiktion 1–15 + Live-Countdown.",
        en: "Etos Kosmou since 5509 BC, New Year on Sept 1, 15-year Indiction cycle + live countdown."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "BYZANTINE WORLD ERA (ETOS KOSMOU) + NEW YEAR COUNTDOWN" : "BYZANTINISCHE WELTÄRA (ETOS KOSMOU) + LIVE-COUNTDOWN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">ETOS KOSMOU (ANNO MUNDI)</div><div class="yc-big" id="byz-main">–</div><div class="mod-card-desc" id="byz-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT BYZANTINE NEW YEAR (SEPT 1)" : "BIS BYZANTINISCHES NEUJAHR (1. SEPT.)"}</div><div class="yc-big" id="byz-cd" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="byz-clock" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="byz-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear();
        const afterSept = now.getMonth() >= 8;
        const amYear = y + (afterSept ? 5509 : 5508);
        const indiction = ((amYear - 1) % 15) + 1;
        const curStart = new Date(afterSept ? y : y - 1, 8, 1, 0, 0, 0);
        const nextNewYear = new Date(afterSept ? y + 1 : y, 8, 1, 0, 0, 0);
        const remSec = Math.max(0, Math.floor((nextNewYear - now) / 1000));
        const pct = Math.min(100, Math.max(0, (now - curStart) / (nextNewYear - curStart) * 100));
        root.querySelector("#byz-main").textContent = `${ctx.fmtNum(amYear)} AM`;
        root.querySelector("#byz-sub").textContent = `${isEn ? "Indiction" : "Indiktion"} ${indiction}/15 · ${isEn ? "Year Progress" : "Jahresfortschritt"} ${pct.toFixed(4)} %`;
        root.querySelector("#byz-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#byz-clock").textContent = `${isEn ? "Constantinople/Istanbul" : "Konstantinopel/Istanbul"}: ${safeZoneClock(now, "Europe/Istanbul", 180)} · ${ctx.fmtNum(remSec)} s`;
        root.querySelector("#byz-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #157 ALTNORDISCHER / ISLÄNDISCHER MISSERISTAL-KALENDER
    {
      id: "cal_icelandic",
      icon: "❄️",
      cat: "calendars",
      world: 12,
      name: { de: "Altnordischer Kalender", en: "Old Norse / Icelandic" },
      desc: {
        de: "Misseristal mit nur 2 Jahreszeiten (Sumar & Vetur), 12 nordischen Monaten + Reykjavík-Uhr.",
        en: "Misseristal with just 2 seasons (Sumar & Vetur), 12 Norse months + Reykjavik live clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "OLD NORSE / ICELANDIC MISSERISTAL + LIVE CLOCK" : "ALTNORDISCHER MISSERISTAL-KALENDER + LIVE-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SEASON & NORSE MONTH" : "JAHRESZEIT & NORDISCHER MONAT"}</div><div class="yc-big" id="ice-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="ice-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "REYKJAVIK LIVE · NEXT SEASON" : "REYKJAVÍK LIVE · NÄCHSTE SAISON"}</div><div class="yc-big" id="ice-clock">00:00:00</div><div class="mod-card-desc" id="ice-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="ice-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear();
        // Sumardagurinn fyrsti: erster Donnerstag nach dem 18. April (19.-25. April)
        function firstSummer(yr) {
          for (let d = 19; d <= 25; d++) {
            const dt = new Date(yr, 3, d, 0, 0, 0);
            if (dt.getDay() === 4) return dt;
          }
          return new Date(yr, 3, 22, 0, 0, 0);
        }
        function firstWinter(yr) {
          for (let d = 21; d <= 27; d++) {
            const dt = new Date(yr, 9, d, 0, 0, 0);
            if (dt.getDay() === 6) return dt;
          }
          return new Date(yr, 9, 24, 0, 0, 0);
        }
        const sumStart = firstSummer(y), winStart = firstWinter(y);
        let isSummer, seasonStart, seasonEnd;
        if (now >= sumStart && now < winStart) {
          isSummer = true; seasonStart = sumStart; seasonEnd = winStart;
        } else if (now >= winStart) {
          isSummer = false; seasonStart = winStart; seasonEnd = firstSummer(y + 1);
        } else {
          isSummer = false; seasonStart = firstWinter(y - 1); seasonEnd = sumStart;
        }
        const dayInSeason = Math.floor((now - seasonStart) / 86400000);
        const weekNum = Math.floor(dayInSeason / 7) + 1;
        const sumMonths = ["Harpa","Skerpla","Sólmánuður","Heyannir","Tvímánuður","Haustmánuður"];
        const winMonths = ["Gormánuður","Ýlir","Mörsugur","Þorri","Góa","Einmánuður"];
        const mIdx = Math.min(5, Math.floor(dayInSeason / 30));
        const mDay = (dayInSeason % 30) + 1;
        const remSec = Math.max(0, Math.floor((seasonEnd - now) / 1000));
        const pct = Math.min(100, (now - seasonStart) / (seasonEnd - seasonStart) * 100);
        root.querySelector("#ice-main").textContent = `${mDay}. ${(isSummer ? sumMonths : winMonths)[mIdx]}`;
        root.querySelector("#ice-sub").textContent = `${isSummer ? "☀️ Sumar" : "❄️ Vetur"} · ${isEn ? "Week" : "Woche"} ${weekNum} (${pct.toFixed(1)} %)`;
        root.querySelector("#ice-clock").textContent = safeZoneClock(now, "Atlantic/Reykjavik", 0);
        root.querySelector("#ice-cd").textContent = `${isEn ? (isSummer ? "Until Vetur:" : "Until Sumar:") : (isSummer ? "Bis Vetur:" : "Bis Sumar:")} ${ctx.fmtDur(remSec)}`;
        root.querySelector("#ice-bar").style.width = pct.toFixed(2) + "%";
      }
    },

    // #158 SOWJETISCHER REVOLUTIONSKALENDER (5- & 6-TAGE-WOCHE)
    {
      id: "cal_soviet_rev",
      icon: "⚙️",
      cat: "calendars",
      world: 12,
      name: { de: "Sowjet-Schichtkalender", en: "Soviet 5-Day Calendar" },
      desc: {
        de: "1929–1940: 5-Tage-Farbschichtwoche (Nepreryvka) & 6-Tage-Woche (Shestidnevka) + Moskau-Uhr.",
        en: "1929–1940: 5-day color-shift week (Nepreryvka) & 6-day week (Shestidnevka) + Moscow clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SOVIET 5-DAY COLOR-SHIFT CALENDAR + LIVE MOSCOW CLOCK" : "SOWJETISCHER 5-TAGE-FARBSCHICHTKALENDER + MOSKAU-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "5-DAY NEPRERYVKA COLOR SHIFT" : "5-TAGE-NEPRERYVKA-FARBSCHICHT"}</div><div class="yc-big" id="sov-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="sov-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "MOSCOW LIVE (UTC+3)" : "MOSKAU LIVE (UTC+3)"}</div><div class="yc-big" id="sov-clock">00:00:00</div><div class="mod-card-desc" id="sov-six" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Every citizen had a color (Yellow, Pink, Red, Purple, Green) – 4 workdays, 1 day off, factories ran 360 days." : "Jeder Bürger hatte eine Farbe (Gelb, Rosa, Rot, Violett, Grün) – 4 Tage Arbeit, 1 Tag frei, Fabriken liefen nonstop."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        const doy = Math.floor((now - startOfYear) / 86400000); // 0..365
        const colors = isEn
          ? [["🟡 Yellow","Group I off"],["🩷 Pink","Group II off"],["🔴 Red","Group III off"],["🟣 Purple","Group IV off"],["🟢 Green","Group V off"]]
          : [["🟡 Gelb","Schicht I frei"],["🩷 Rosa","Schicht II frei"],["🔴 Rot","Schicht III frei"],["🟣 Violett","Schicht IV frei"],["🟢 Grün","Schicht V frei"]];
        const cIdx = doy % 5;
        const mDay = ((doy % 30) + 1);
        const mNum = Math.min(12, Math.floor(doy / 30) + 1);
        const sixDay = (now.getDate() - 1) % 6 + 1;
        root.querySelector("#sov-main").textContent = `${colors[cIdx][0]} · ${isEn ? "Day" : "Tag"} ${cIdx + 1}/5`;
        root.querySelector("#sov-sub").textContent = `${colors[cIdx][1]} · 30-${isEn ? "Day Month" : "Tage-Monat"} ${mNum}, ${isEn ? "Day" : "Tag"} ${mDay}`;
        root.querySelector("#sov-clock").textContent = safeZoneClock(now, "Europe/Moscow", 180);
        root.querySelector("#sov-six").textContent = `6-${isEn ? "Day Shestidnevka" : "Tage-Woche"}: ${isEn ? "Day" : "Tag"} ${sixDay}/6 ${sixDay === 6 ? (isEn ? "(Rest Day!)" : "(Ruhetag!)") : ""}`;
      }
    },

    // #159 SCHWEDISCHER KALENDER & DER 30. FEBRUAR 1712
    {
      id: "cal_swedish_1712",
      icon: "🇸🇪",
      cat: "calendars",
      world: 12,
      name: { de: "30. Februar 1712 (Schweden)", en: "Feb 30, 1712 (Sweden)" },
      desc: {
        de: "Das berühmteste Kalender-Kuriosum der Geschichte: Live-Sekunden seit dem 30. Februar 1712!",
        en: "History's wildest calendar quirk: live ticking seconds since February 30, 1712 in Sweden!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SWEDISH CALENDAR CURIO · FEBRUARY 30, 1712" : "SCHWEDISCHES KALENDER-KURIOSUM · 30. FEBRUAR 1712"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SECONDS SINCE FEB 30, 1712" : "SEKUNDEN SEIT DEM 30. FEBRUAR 1712"}</div><div class="yc-big" id="swe-sec" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="swe-days" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "STOCKHOLM LIVE CLOCK" : "STOCKHOLM LIVE-UHR"}</div><div class="yc-big" id="swe-clock">00:00:00</div><div class="mod-card-desc" style="margin-top:4px">${isEn ? "Gregorian equivalent: March 11, 1712" : "Gregorianisch: 11. März 1712"}</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Sweden skipped the leap day in 1700, forgot 1704 & 1708, and inserted a double leap day (Feb 30, 1712) to return to the Julian calendar!" : "Schweden ließ 1700 den Schalttag weg, vergaß 1704 & 1708 und schob 1712 den weltweit berühmten 30. Februar ein!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        // 30. Feb 1712 (schwedisch) = 11. März 1712 gregorianisch 00:00 UTC
        const feb30 = Date.UTC(1712, 2, 11, 0, 0, 0);
        const sec = Math.floor((now.getTime() - feb30) / 1000);
        const days = Math.floor(sec / 86400);
        root.querySelector("#swe-sec").textContent = `${ctx.fmtNum(sec)} s`;
        root.querySelector("#swe-days").textContent = `${ctx.fmtNum(days)} ${isEn ? "days ago" : "Tage her"} (${(days / 365.2425).toFixed(2)} ${isEn ? "years" : "Jahre"})`;
        root.querySelector("#swe-clock").textContent = safeZoneClock(now, "Europe/Stockholm", 60);
      }
    },

    // #160 INKA-KALENDER (INTIHUATANA-SONNENKALENDER)
    {
      id: "cal_inca",
      icon: "🦙",
      cat: "calendars",
      world: 12,
      name: { de: "Inka-Kalender", en: "Inca Intihuatana Cal." },
      desc: {
        de: "12 Anden-Monate (Inti Raymi, Capac Raymi…) & live Cusco-Sonnenuhr (Intihuatana-Schatten).",
        en: "12 Andean months (Inti Raymi, Capac Raymi…) & live Cusco Intihuatana solar shadow clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "INCA INTIHUATANA CALENDAR + LIVE CUSCO SOLAR CLOCK" : "INKA-KALENDER (INTIHUATANA) + CUSCO-SONNENUHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "ANDEAN MONTH & FESTIVAL" : "ANDEN-MONAT & FEST"}</div><div class="yc-big" id="inc-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="inc-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "CUSCO LIVE (PERU, UTC-5)" : "CUSCO LIVE (PERU, UTC-5)"}</div><div class="yc-big" id="inc-clock">00:00:00</div><div class="mod-card-desc" id="inc-sun" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="inc-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const months = [
          ["Camay Quilla","Fasten & Buße","Fasting & Penance"],
          ["Hatun Pucuy","Große Reife","Great Ripening"],
          ["Paucar Varay","Blütenpracht","Flower Garment"],
          ["Ayrihua","Mais-Ernte","Maize Harvest"],
          ["Aymoray","Erntedank","Harvest Song"],
          ["Inti Raymi","Sonnenfest (Südwinter)","Festival of the Sun"],
          ["Anta Situa","Erdreinigung","Earth Purification"],
          ["Capac Situa","Aussaat-Reinigung","Sowing Purification"],
          ["Uma Raymi","Wasser-Fest","Water Festival"],
          ["Ayamarca","Fest der Ahnen","Ancestor Procession"],
          ["Capac Inti Raymi","Großes Sonnenfest","Great Sun Feast"],
          ["Capac Raymi","Süd-Sommersonnenwende","Royal Sun Solstice"]
        ];
        const m = now.getMonth();
        const cuscoMs = now.getTime() - 5 * 3600000;
        const cd = new Date(cuscoMs);
        const hFloat = cd.getUTCHours() + cd.getUTCMinutes() / 60 + cd.getUTCSeconds() / 3600;
        const sunAlt = Math.max(0, Math.sin((hFloat - 6) / 12 * Math.PI) * 100);
        root.querySelector("#inc-main").textContent = `${now.getDate()}. ${months[m][0]}`;
        root.querySelector("#inc-sub").textContent = isEn ? months[m][2] : months[m][1];
        root.querySelector("#inc-clock").textContent = safeZoneClock(now, "America/Lima", -300);
        root.querySelector("#inc-sun").textContent = sunAlt > 0
          ? `${isEn ? "Inti Solar Arc" : "Inti-Sonnenbogen"}: ${sunAlt.toFixed(1)} %`
          : (isEn ? "Night in Cusco (Mama Quilla Moon)" : "Nacht in Cusco (Mama Quilla Mond)");
        root.querySelector("#inc-bar").style.width = sunAlt.toFixed(1) + "%";
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
