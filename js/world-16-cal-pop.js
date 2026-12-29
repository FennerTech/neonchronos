/* ==========================================================================
   NEON CHRONOS – Welt 16: 10 Popkultur-, Folklore-, Alltags-Kalender &
                  #200 Master 20-Kalender-Vergleich (#191–#200)
   ALLE mit eigener Live-Uhr / Echtzeit-Anzeige!
   100 % lokal, DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }
  function localClock(d) { return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`; }
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function getDOY(d) {
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d.getTime() - start.getTime()) / 86400000) + 1;
  }
  function gregorianToJDN(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const y2 = y + 4800 - a;
    const m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }
  function jdnToJulian(jdn) {
    const c = jdn + 32082;
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    return {
      day: e - Math.floor((153 * m + 2) / 5) + 1,
      month: m + 3 - 12 * Math.floor(m / 10),
      year: d - 4800 + Math.floor(m / 10)
    };
  }
  // Exakte Gauß-Osterformel (Gregorianisch)
  function getEasterDate(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=März, 4=April
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day, 0, 0, 0);
  }

  function safeIntlShort(date, locale, cal) {
    try {
      return new Intl.DateTimeFormat(`${locale}-u-ca-${cal}`, {
        year: "numeric", month: "short", day: "numeric"
      }).format(date);
    } catch {
      return "–";
    }
  }

  NC.ext.registerWorld([
    // #191 AUENLAND-KALENDER (SHIRE RECKONING) + 7 HOBBIT-MAHLZEITEN-UHR
    {
      id: "cal_shire",
      icon: "🌿",
      cat: "calendars",
      world: 16,
      name: { de: "Auenland-Kalender", en: "Shire Reckoning & Meals" },
      desc: {
        de: "Tolkiens Auenland-Zeitrechnung (Nachjul, Solmath, Rethe…) + live 7-Hobbit-Mahlzeiten-Uhr!",
        en: "Tolkien's Shire Reckoning (Afteryule, Solmath, Rethe…) + live 7 Hobbit Meal-Times clock!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "SHIRE RECKONING + LIVE 7 HOBBIT MEAL-TIMES CLOCK" : "AUENLAND-ZEITRECHNUNG + 7-HOBBIT-MAHLZEITEN-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SHIRE DATE (12×30 + YULE & LITHE)" : "AUENLAND-DATUM (12×30 + JUL & LITHE)"}</div><div class="yc-big" id="shi-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="shi-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT HOBBIT MEAL IN" : "NÄCHSTE HOBBIT-MAHLZEIT IN"}</div><div class="yc-big" id="shi-cd">00:00:00</div><div class="mod-card-desc" id="shi-meal" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="shi-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const monthsDe = ["Nachjul","Solmath","Rethe","Astron","Thrimidge","Vorlithe","Nachlithe","Wedmath","Halimath","Winterfilth","Blotmath","Vorjul"];
        const monthsEn = ["Afteryule","Solmath","Rethe","Astron","Thrimidge","Forelithe","Afterlithe","Wedmath","Halimath","Winterfilth","Blotmath","Foreyule"];
        const wds = isEn ? ["Sterday","Sunday","Monday","Trewsday","Hevensday","Mersday","Highday"] : ["Sterntag","Sonntag","Montag","Trewstag","Himmelstag","Merstag","Hochtag"];
        const y = now.getFullYear();
        const srYear = y - 600; // Symbolische Auenland-Zählung
        // Auenland-Neujahr beginnt um die Wintersonnenwende (22. Dez.)
        let start = new Date(y, 11, 22, 0, 0, 0);
        if (now < start) start = new Date(y - 1, 11, 22, 0, 0, 0);
        const doy = Math.floor((now - start) / 86400000); // 0..365
        let main, sub;
        if (doy === 0) { main = `2. ${isEn ? "Yule" : "Jultag"} · SR ${srYear}`; sub = isEn ? "Shire New Year's Day!" : "Auenland-Neujahrstag!"; }
        else if (doy === 181) { main = `1. Lithe · SR ${srYear}`; sub = isEn ? "Midsummer Eve" : "Vorabend von Mittsommer"; }
        else if (doy === 182) { main = `${isEn ? "Midyear's Day" : "Mittjahrestag"} · SR ${srYear}`; sub = isEn ? "Day outside the week!" : "Tag außerhalb der Woche!"; }
        else if (doy === 183) { main = `2. Lithe · SR ${srYear}`; sub = isEn ? "Midsummer Festival" : "Mittsommer-Fest"; }
        else if (doy >= 364) { main = `1. ${isEn ? "Yule" : "Jultag"} · SR ${srYear}`; sub = isEn ? "Year-End Yule Feast" : "Jahresend-Julfest"; }
        else {
          const adj = doy > 183 ? doy - 4 : doy - 1;
          const m = Math.min(11, Math.floor(adj / 30));
          const d = (adj % 30) + 1;
          main = `${wds[adj % 7]}, ${d}. ${(isEn ? monthsEn : monthsDe)[m]} · SR ${srYear}`;
          sub = `${isEn ? "Shire Month" : "Auenland-Monat"} ${m + 1}/12`;
        }
        // Die 7 heiligen Hobbit-Mahlzeiten
        const meals = [
          [7, 0, "🥐 Frühstück", "🥐 Breakfast"],
          [9, 0, "🍳 Zweites Frühstück", "🍳 Second Breakfast"],
          [11, 0, "☕ Elfuhr-Imbiss", "☕ Elevenses"],
          [13, 0, "🍲 Mittagessen", "🍲 Luncheon"],
          [15, 0, "🫖 Nachmittagstee", "🫖 Afternoon Tea"],
          [18, 0, "🍖 Abendessen", "🍖 Dinner"],
          [21, 0, "🥧 Nachtmahl", "🥧 Supper"]
        ];
        let nextMeal = null, nextMs = Infinity;
        for (const [h, m, de, en] of meals) {
          const t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
          if (t > now && t - now < nextMs) { nextMs = t - now; nextMeal = { h, m, label: isEn ? en : de }; }
        }
        if (!nextMeal) {
          const t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 7, 0, 0);
          nextMs = t - now;
          nextMeal = { h: 7, m: 0, label: isEn ? meals[0][3] : meals[0][2] };
        }
        const remSec = Math.max(0, Math.floor(nextMs / 1000));
        root.querySelector("#shi-main").textContent = main;
        root.querySelector("#shi-sub").textContent = sub;
        root.querySelector("#shi-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#shi-meal").textContent = `${nextMeal.label} (${pad2(nextMeal.h)}:00) · ${localClock(now)}`;
        root.querySelector("#shi-bar").style.width = ((doy + 1) / 365 * 100).toFixed(2) + "%";
      }
    },

    // #192 GALAKTISCHER STANDARDKALENDER (SCI-FI: 10×35 + 3 FESTWOCHEN)
    {
      id: "cal_galactic",
      icon: "🚀",
      cat: "calendars",
      world: 16,
      name: { de: "Galaktischer Standardkal.", en: "Galactic Standard Cal." },
      desc: {
        de: "Sci-Fi-Standardjahr: 10 Monate à 35 Tage (7×5-Tage-Wochen) + 3 Festwochen = 368 Tage + Live-Uhr!",
        en: "Sci-Fi standard year: 10 months × 35 days (5-day weeks) + 3 festival weeks = 368 days + live clock!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GALACTIC STANDARD CALENDAR (10×35) + LIVE METRIC TICK" : "GALAKTISCHER STANDARDKALENDER (10×35) + LIVE-SEKTORUHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "GALACTIC DATE (GRS)" : "GALAKTISCHES DATUM (GRS)"}</div><div class="yc-big" id="gal-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="gal-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "GALACTIC STANDARD TIME" : "GALAKTISCHE STANDARDZEIT"}</div><div class="yc-big" id="gal-clock">00:00:00</div><div class="mod-card-desc" id="gal-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="gal-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const daysSince2000 = Math.floor((now.getTime() - Date.UTC(2000, 0, 1)) / 86400000);
        const galYr = Math.floor(daysSince2000 / 368) + 3600; // Sci-Fi Epoche
        const doy = ((daysSince2000 % 368) + 368) % 368; // 0..367
        const months = ["Elona","Kelona","Selona","Telona","Nelona","Helona","Melona","Yelona","Relona","Welona"];
        const wds = ["Primeday","Centaxday","Taungsday","Zhellday","Benduday"];
        let main, sub;
        if (doy >= 350) {
          const fw = Math.floor((doy - 350) / 6) + 1;
          main = `${isEn ? "Festival Week" : "Festwoche"} ${fw} · ${isEn ? "Day" : "Tag"} ${((doy - 350) % 6) + 1} · ${galYr} GRS`;
          sub = isEn ? "Galactic Core Holiday Cycle" : "Galaktischer Kernwelt-Feiertag";
        } else {
          const m = Math.floor(doy / 35), d = (doy % 35) + 1;
          main = `${wds[(d - 1) % 5]}, ${d}. ${months[m]} · ${galYr} GRS`;
          sub = `${isEn ? "Month" : "Monat"} ${m + 1}/10 · 5-${isEn ? "Day Week" : "Tage-Woche"} ${Math.ceil(d / 5)}/7`;
        }
        const secUtc = now.getUTCHours() * 3600 + now.getUTCMinutes() * 60 + now.getUTCSeconds();
        root.querySelector("#gal-main").textContent = main;
        root.querySelector("#gal-sub").textContent = sub;
        root.querySelector("#gal-clock").textContent = `${pad2(now.getUTCHours())}:${pad2(now.getUTCMinutes())}:${pad2(now.getUTCSeconds())} GST`;
        root.querySelector("#gal-sec").textContent = `${isEn ? "Day" : "Tag"} ${doy + 1}/368 · ${ctx.fmtNum(secUtc)} / 86.400 s`;
        root.querySelector("#gal-bar").style.width = ((doy + 1) / 368 * 100).toFixed(2) + "%";
      }
    },

    // #193 EWIGER SEPTEMBER (ETERNAL SEPTEMBER SEIT 1. SEPT. 1993!)
    {
      id: "cal_eternal_sept",
      icon: "🖥️",
      cat: "calendars",
      world: 16,
      name: { de: "Ewiger September (1993)", en: "Eternal September (1993)" },
      desc: {
        de: "Legendärer Internet-Kalender seit dem 1. Sept. 1993: Heute ist der 12.xxx. September 1993 – live tickend!",
        en: "Legendary Usenet calendar since Sept 1, 1993: Today is September 12,xxx, 1993 – ticking live!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ETERNAL SEPTEMBER · SEPTEMBER 1993 NEVER ENDED!" : "EWIGER SEPTEMBER · DER SEPTEMBER 1993 ENDETE NIE!"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "ETERNAL SEPTEMBER DATE" : "EWIGER-SEPTEMBER-DATUM"}</div><div class="yc-big" id="esept-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="esept-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE CLOCK · SECONDS IN SEPT 1993" : "LIVE-UHR · SEKUNDEN IM SEPT. 1993"}</div><div class="yc-big" id="esept-clock">00:00:00</div><div class="mod-card-desc" id="esept-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "In Sept 1993 AOL opened Usenet to the public – netizens joked that the 'freshman September' never ended!" : "Im Sept. 1993 öffnete AOL das Usenet für Millionen Neulinge – seither zählen Internet-Veteranen den September 1993 einfach weiter!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const sept1 = new Date(1993, 8, 1, 0, 0, 0);
        const sec = Math.floor((now - sept1) / 1000);
        const dayNum = Math.floor(sec / 86400) + 1;
        root.querySelector("#esept-main").textContent = isEn
          ? `September ${ctx.fmtNum(dayNum)}, 1993`
          : `${ctx.fmtNum(dayNum)}. September 1993`;
        root.querySelector("#esept-sub").textContent = isEn
          ? `Day #${ctx.fmtNum(dayNum)} of the longest month in history`
          : `Tag #${ctx.fmtNum(dayNum)} des längsten Monats der Geschichte`;
        root.querySelector("#esept-clock").textContent = localClock(now);
        root.querySelector("#esept-sec").textContent = `${ctx.fmtNum(sec)} s ${isEn ? "into Sept 1993" : "im Sept. 1993"}`;
      }
    },

    // #194 GAMING-ZEIT-KALENDER (MINECRAFT 20-MIN-TAG, STARDEW & SKYRIM)
    {
      id: "cal_gaming_time",
      icon: "🎮",
      cat: "calendars",
      world: 16,
      name: { de: "Gaming-Welten-Kalender", en: "Gaming Worlds Calendar" },
      desc: {
        de: "Wie spät ist es in Videospielen? Live Minecraft-Uhr (1 Tag = 20 Min.!), Stardew-Saison & Skyrim-Tage!",
        en: "What time is it in gaming worlds? Live Minecraft clock (1 day = 20 min!), Stardew season & Skyrim days!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GAMING WORLDS CALENDAR · LIVE MINECRAFT / STARDEW / SKYRIM" : "GAMING-WELTEN-KALENDER · LIVE MINECRAFT / STARDEW / SKYRIM"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">⛏️ MINECRAFT (1 ${isEn ? "DAY" : "TAG"} = 20 MIN · 24.000 TICKS)</div><div class="yc-big" id="gam-mc">00:00</div><div class="mod-card-desc" id="gam-mcsub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">🌾 STARDEW VALLEY &amp; 🐉 SKYRIM</div><div class="yc-big" id="gam-sv" style="font-size:clamp(15px,2.2vw,20px)">–</div><div class="mod-card-desc" id="gam-sky" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="gam-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const elapsed = Number(NC.state.count || 0n); // Echte Neon-Chronos-Sekunden!
        // Minecraft: 1 Tag = 1200 Echtzeit-Sekunden (72x schneller!), 20 Ticks/Sek -> 24000 Ticks/Tag
        const mcDay = Math.floor(elapsed / 1200) + 1;
        const mcSecInDay = elapsed % 1200;
        const mcTicks = mcSecInDay * 20;
        // Tick 0 = 06:00 Uhr morgens
        const mcMinOfDay = Math.floor(((mcTicks + 6000) % 24000) / 24000 * 1440);
        const mcH = Math.floor(mcMinOfDay / 60), mcM = mcMinOfDay % 60;
        const mcPhase = mcH >= 6 && mcH < 18 ? (isEn ? "☀️ Daylight" : "☀️ Taglicht") : (isEn ? "🌙 Monsters Spawn!" : "🌙 Nacht (Monster!)");

        // Stardew Valley: 1 Tag ~ 14 Min (840 s), 28 Tage/Saison, 4 Saisons/Jahr
        const svTotalDays = Math.floor(elapsed / 840);
        const svYear = Math.floor(svTotalDays / 112) + 1;
        const svSeasonIdx = Math.floor((svTotalDays % 112) / 28);
        const svDay = (svTotalDays % 28) + 1;
        const svSeasons = isEn ? ["🌸 Spring","☀️ Summer","🍂 Fall","❄️ Winter"] : ["🌸 Frühling","☀️ Sommer","🍂 Herbst","❄️ Winter"];

        // Skyrim: 20x Echtzeit (1 Tag = 72 Min = 4320 s)
        const skyDays = Math.floor(elapsed / 4320) + 1;

        root.querySelector("#gam-mc").textContent = `${pad2(mcH)}:${pad2(mcM)} · ${mcPhase}`;
        root.querySelector("#gam-mcsub").textContent = `${isEn ? "Minecraft Day" : "Minecraft-Tag"} #${ctx.fmtNum(mcDay)} · Tick ${ctx.fmtNum(mcTicks)}/24.000`;
        root.querySelector("#gam-sv").textContent = `${svSeasons[svSeasonIdx]}, ${isEn ? "Day" : "Tag"} ${svDay}/28 · ${isEn ? "Yr" : "J."} ${svYear}`;
        root.querySelector("#gam-sky").textContent = `🐉 Skyrim (20×): ${isEn ? "Day" : "Tag"} #${ctx.fmtNum(skyDays)} ${isEn ? "since counter start" : "seit Zählerstart"}`;
        root.querySelector("#gam-bar").style.width = (mcSecInDay / 1200 * 100).toFixed(2) + "%";
      }
    },

    // #195 100-TAGE-HEKATONTADEN-KALENDER (JAHRES- & LEBENS-HUNDERTER)
    {
      id: "cal_hekatontad",
      icon: "💯",
      cat: "calendars",
      world: 16,
      name: { de: "100-Tage-Hekatontaden", en: "100-Day Hekatontad Cal." },
      desc: {
        de: "Teilt die Zeit in klare 100-Tage-Blöcke (Hekatontaden) + Live-Countdown zum nächsten 100-Tage-Jubiläum!",
        en: "Divides time into crisp 100-day blocks (Hekatontads) + live countdown to the next 100-day milestone!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "100-DAY HEKATONTAD CALENDAR + LIVE JUBILEE COUNTDOWN" : "100-TAGE-HEKATONTADEN-KALENDER + JUBILÄUMS-COUNTDOWN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "CURRENT 100-DAY BLOCK OF YEAR" : "AKTUELLER 100-TAGE-BLOCK DES JAHRES"}</div><div class="yc-big" id="hek-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="hek-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT 100-DAY MILESTONE IN" : "NÄCHSTES 100-TAGE-JUBILÄUM IN"}</div><div class="yc-big" id="hek-cd">–</div><div class="mod-card-desc" id="hek-cent" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="hek-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear(), doy = getDOY(now);
        const block = Math.floor((doy - 1) / 100) + 1; // 1..4
        const dayInBlock = ((doy - 1) % 100) + 1;
        const nextMark = block < 4 ? block * 100 : (isLeap(y) ? 366 : 365);
        const target = new Date(y, 0, nextMark + 1, 0, 0, 0);
        const remSec = Math.max(0, Math.floor((target - now) / 1000));
        // 100-Tage-Blöcke seit dem Jahr 2000
        const days2000 = Math.floor((now.getTime() - Date.UTC(2000, 0, 1)) / 86400000);
        const h2000 = Math.floor(days2000 / 100) + 1;
        root.querySelector("#hek-main").textContent = `${isEn ? "Block" : "Hekatontade"} #${block} · ${isEn ? "Day" : "Tag"} ${dayInBlock}/100`;
        root.querySelector("#hek-sub").textContent = `${isEn ? "Day" : "Tag"} ${doy} ${isEn ? "of" : "von"} ${y} (${dayInBlock} %)`;
        root.querySelector("#hek-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#hek-cent").textContent = `${isEn ? "Century Block since 2000:" : "Hekatontade seit 2000:"} #${h2000} · ${localClock(now)}`;
        root.querySelector("#hek-bar").style.width = dayInBlock + "%";
      }
    },

    // #196 KIRCHENJAHR- & OSTERKALENDER (EXAKTE GAUSS-OSTERFORMEL)
    {
      id: "cal_liturgical",
      icon: "🔔",
      cat: "calendars",
      world: 16,
      name: { de: "Kirchenjahr & Osterformel", en: "Liturgical Year & Easter" },
      desc: {
        de: "Berechnet Ostern per Gauß-Formel, zeigt die aktuelle Kirchenjahres-Farbe & Countdown zum nächsten Hochfest!",
        en: "Computes Easter via Gauss's algorithm, shows current liturgical season & live countdown to the next feast!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "LITURGICAL CHURCH YEAR & GAUSS EASTER CALCULATOR" : "KIRCHENJAHR & EXAKTE GAUSS-OSTERFORMEL"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "CURRENT LITURGICAL SEASON" : "AKTUELLE KIRCHENJAHRES-ZEIT"}</div><div class="yc-big" id="lit-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="lit-easter" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT MOVABLE FEAST IN" : "NÄCHSTES HOCHFEST IN"}</div><div class="yc-big" id="lit-cd">–</div><div class="mod-card-desc" id="lit-next" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc" id="lit-dates">–</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear();
        const easter = getEasterDate(y);
        const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 0, 0, 0);
        const ashWed = addDays(easter, -46);
        const ascension = addDays(easter, 39);
        const pentecost = addDays(easter, 49);
        // 1. Advent: 4. Sonntag vor dem 25. Dezember
        const xmas = new Date(y, 11, 25, 0, 0, 0);
        const advent1 = addDays(xmas, -(xmas.getDay() || 7) - 21);

        let season;
        if (now >= advent1 && now < xmas) season = isEn ? "🟣 Advent" : "🟣 Adventszeit";
        else if (now >= xmas || (now.getMonth() === 0 && now.getDate() <= 6)) season = isEn ? "⚪ Christmastide" : "⚪ Weihnachtszeit";
        else if (now < ashWed) season = isEn ? "🟢 Epiphany Time" : "🟢 Epiphaniaszeit";
        else if (now < easter) season = isEn ? "🟣 Lent / Passiontide" : "🟣 Passions- / Fastenzeit";
        else if (now <= pentecost) season = isEn ? "⚪ Eastertide" : "⚪ Osterzeit";
        else season = isEn ? "🟢 Trinity / Ordinary Time" : "🟢 Trinitatiszeit";

        const feasts = [
          [ashWed, isEn ? "Ash Wednesday" : "Aschermittwoch"],
          [easter, isEn ? "Easter Sunday" : "Ostersonntag"],
          [ascension, isEn ? "Ascension Day" : "Christi Himmelfahrt"],
          [pentecost, isEn ? "Pentecost" : "Pfingstsonntag"],
          [advent1, isEn ? "1st Advent" : "1. Advent"],
          [xmas, isEn ? "Christmas" : "Weihnachten"],
          [getEasterDate(y + 1), `${isEn ? "Easter" : "Ostern"} ${y + 1}`]
        ];
        let next = feasts[feasts.length - 1];
        for (const f of feasts) { if (f[0] > now) { next = f; break; } }
        const remSec = Math.max(0, Math.floor((next[0] - now) / 1000));
        const fmtD = (d) => `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`;
        root.querySelector("#lit-main").textContent = season;
        root.querySelector("#lit-easter").textContent = `${isEn ? "Easter" : "Ostern"} ${y}: ${fmtD(easter)} · ${isEn ? "Pentecost:" : "Pfingsten:"} ${fmtD(pentecost)}`;
        root.querySelector("#lit-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#lit-next").textContent = `${next[1]} (${fmtD(next[0])}) · ${localClock(now)}`;
        root.querySelector("#lit-dates").textContent = `${isEn ? "Ascension:" : "Himmelfahrt:"} ${fmtD(ascension)} · ${isEn ? "1st Advent:" : "1. Advent:"} ${fmtD(advent1)}`;
      }
    },

    // #197 LOSTAGE- & BAUERNREGELN-KALENDER (EISHEILIGE, SIEBENSCHLÄFER…)
    {
      id: "cal_bauernregeln",
      icon: "🌾",
      cat: "calendars",
      world: 16,
      name: { de: "Lostage & Bauernregeln", en: "Weather-Lore & Lostage" },
      desc: {
        de: "Eisheilige, Schafskälte, Siebenschläfer, Hundstage & Altweibersommer – mit Live-Countdown zum nächsten Lostag!",
        en: "Ice Saints, Seven Sleepers Day, Dog Days & Indian Summer – with live countdown to the next lore day!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "EUROPEAN WEATHER-LORE & LOSTAGE CALENDAR" : "HISTORISCHER LOSTAGE- & BAUERNREGELN-KALENDER"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "NEXT WEATHER-LORE DAY" : "NÄCHSTER LOSTAG"}</div><div class="yc-big" id="bau-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="bau-lore" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE COUNTDOWN" : "LIVE-COUNTDOWN"}</div><div class="yc-big" id="bau-cd">–</div><div class="mod-card-desc" id="bau-clock" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc" id="bau-all">–</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear();
        const days = [
          [1, 2, "🕯️ Mariä Lichtmess", "🕯️ Candlemas", "Ist's an Lichtmess hell und rein, wird ein langer Winter sein.", "Clear Candlemas signals more winter ahead."],
          [4, 11, "❄️ Eisheilige (Mamertus)", "❄️ Ice Saints", "Vor Nachtfrost du nie sicher bist, bis Sophie vorüber ist.", "Last spring frosts before May 15."],
          [5, 11, "🐑 Schafskälte", "🐑 Sheep's Cold", "Kälterückfall im Juni nach der Schafschur.", "Classic mid-June European cold snap."],
          [5, 27, "😴 Siebenschläfertag", "😴 Seven Sleepers Day", "Wie das Wetter am Siebenschläfer, so bleibt es 7 Wochen.", "Sets the Jetstream trend for 7 weeks."],
          [6, 23, "☀️ Hundstage (Sirius)", "☀️ Dog Days of Summer", "Die heißesten Wochen des Hochsommers (bis 23. Aug.).", "Hottest summer period under Sirius."],
          [8, 25, "🍂 Altweibersommer", "🍂 Indian Summer", "Goldene, spätsommerliche Schönwettertage.", "Golden late-September warm spell."],
          [10, 11, "🏮 Martinstag", "🏮 St. Martin's Day", "Hat Martini einen weißen Bart, wird der Winter streng.", "Traditional autumn weather marker."],
          [11, 24, "🎄 Weihnachtstauwetter", "🎄 Christmas Thaw", "Mildes Atlantik-Tauwetter rund um Weihnachten.", "Classic late-December mild spell."]
        ];
        let next = null;
        for (const item of days) {
          const dt = new Date(y, item[0], item[1], 0, 0, 0);
          if (dt > now) { next = { dt, item }; break; }
        }
        if (!next) next = { dt: new Date(y + 1, days[0][0], days[0][1], 0, 0, 0), item: days[0] };
        const remSec = Math.max(0, Math.floor((next.dt - now) / 1000));
        root.querySelector("#bau-main").textContent = `${isEn ? next.item[3] : next.item[2]} (${pad2(next.dt.getDate())}.${pad2(next.dt.getMonth() + 1)}.)`;
        root.querySelector("#bau-lore").textContent = isEn ? next.item[5] : next.item[4];
        root.querySelector("#bau-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#bau-clock").textContent = `${localClock(now)} · ${ctx.fmtNum(remSec)} s`;
        root.querySelector("#bau-all").textContent = isEn
          ? "Tracked lore dates: Candlemas · Ice Saints · Sheep's Cold · Seven Sleepers · Dog Days · Indian Summer · St. Martin's."
          : "Beobachtete Lostage: Lichtmess · Eisheilige · Schafskälte · Siebenschläfer · Hundstage · Altweibersommer · Martini.";
      }
    },

    // #198 FEIERTAGS- & BRÜCKENTAGE-PLANER (DEUTSCHLAND)
    {
      id: "cal_brueckentage",
      icon: "🏖️",
      cat: "calendars",
      world: 16,
      name: { de: "Feiertage & Brückentage", en: "Holidays & Bridge Days" },
      desc: {
        de: "Live-Countdown zum nächsten bundesweiten Feiertag & automatischer Di/Do-Brückentage-Detektor!",
        en: "Live countdown to the next German national holiday & automatic Tue/Thu bridge-day optimizer!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "GERMAN NATIONAL HOLIDAYS & BRIDGE-DAY OPTIMIZER" : "FEIERTAGS-COUNTDOWN & BRÜCKENTAGE-OPTIMIERER (DE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "NEXT NATIONAL HOLIDAY" : "NÄCHSTER BUNDESWEITER FEIERTAG"}</div><div class="yc-big" id="bru-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="bru-tip" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "LIVE COUNTDOWN" : "LIVE-COUNTDOWN"}</div><div class="yc-big" id="bru-cd">–</div><div class="mod-card-desc" id="bru-clock" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc" id="bru-list">–</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        function getHolidays(yr) {
          const e = getEasterDate(yr);
          const add = (n) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + n, 0, 0, 0);
          return [
            [new Date(yr, 0, 1), isEn ? "New Year's Day" : "Neujahr"],
            [add(-2), isEn ? "Good Friday" : "Karfreitag"],
            [add(1), isEn ? "Easter Monday" : "Ostermontag"],
            [new Date(yr, 4, 1), isEn ? "Labour Day" : "Tag der Arbeit"],
            [add(39), isEn ? "Ascension Day" : "Christi Himmelfahrt"],
            [add(50), isEn ? "Whit Monday" : "Pfingstmontag"],
            [new Date(yr, 9, 3), isEn ? "German Unity Day" : "Tag der Deutschen Einheit"],
            [new Date(yr, 11, 25), isEn ? "1st Christmas Day" : "1. Weihnachtstag"],
            [new Date(yr, 11, 26), isEn ? "2nd Christmas Day" : "2. Weihnachtstag"]
          ];
        }
        const y = now.getFullYear();
        const all = getHolidays(y).concat(getHolidays(y + 1));
        const next = all.find(([dt]) => dt > now) || all[0];
        const remSec = Math.max(0, Math.floor((next[0] - now) / 1000));
        const wds = isEn ? ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] : ["So","Mo","Di","Mi","Do","Fr","Sa"];
        const wd = next[0].getDay();
        const bridgeHint = wd === 4
          ? (isEn ? "🔥 Bridge Day Tip: Take Friday off for a 4-day weekend!" : "🔥 Brückentag-Tipp: Freitag frei = 4 Tage frei!")
          : wd === 2
            ? (isEn ? "🔥 Bridge Day Tip: Take Monday off for a 4-day weekend!" : "🔥 Brückentag-Tipp: Montag frei = 4 Tage frei!")
            : (wd === 1 || wd === 5 ? (isEn ? "✨ Automatic 3-day long weekend!" : "✨ Automatisches langes 3-Tage-Wochenende!") : `${wds[wd]}, ${pad2(next[0].getDate())}.${pad2(next[0].getMonth() + 1)}.${next[0].getFullYear()}`);
        const bridges = getHolidays(y).filter(([dt]) => dt.getDay() === 2 || dt.getDay() === 4).map(([dt, nm]) => `${nm} (${wds[dt.getDay()]} ${pad2(dt.getDate())}.${pad2(dt.getMonth() + 1)}.)`);
        root.querySelector("#bru-main").textContent = `${next[1]} (${wds[wd]}, ${pad2(next[0].getDate())}.${pad2(next[0].getMonth() + 1)}.)`;
        root.querySelector("#bru-tip").textContent = bridgeHint;
        root.querySelector("#bru-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#bru-clock").textContent = `${localClock(now)} · ${ctx.fmtNum(remSec)} s`;
        root.querySelector("#bru-list").textContent = `${isEn ? "Top Bridge Days in" : "Top-Brückentage"} ${y}: ${bridges.join(" · ") || "–"}`;
      }
    },

    // #199 KELTISCHER OGHAM-BAUMKALENDER (13 BAUMMONATE)
    {
      id: "cal_ogham_trees",
      icon: "🌳",
      cat: "calendars",
      world: 16,
      name: { de: "Keltischer Baumkalender", en: "Celtic Ogham Tree Cal." },
      desc: {
        de: "13 mythologische Baummonate (Birke, Eberesche, Esche, Eiche, Hasel…) mit Ogham-Rune & Live-Countdown.",
        en: "13 mythological tree months (Birch, Rowan, Ash, Oak, Hazel…) with Ogham rune & live countdown."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "CELTIC OGHAM TREE CALENDAR (13 LUNAR TREE MONTHS)" : "KELTISCHER OGHAM-BAUMKALENDER (13 BAUMMONATE)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "CURRENT TREE SIGN & OGHAM" : "AKTUELLER BAUMMONAT & OGHAM-RUNE"}</div><div class="yc-big" id="ogh-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="ogh-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT TREE MONTH IN" : "NÄCHSTER BAUMMONAT IN"}</div><div class="yc-big" id="ogh-cd">–</div><div class="mod-card-desc" id="ogh-clock" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="ogh-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const trees = [
          ["ᚁ Beith","Birke","Birch","Neubeginn & Klarheit","New Beginnings"],
          ["ᚂ Luis","Eberesche","Rowan","Schutz & Vision","Protection & Vision"],
          ["ᚃ Nion","Esche","Ash","Verbindung & Kraft","Connection & Strength"],
          ["ᚄ Fearn","Erle","Alder","Mut & Ausdauer","Courage & Endurance"],
          ["ᚅ Saille","Weide","Willow","Intuition & Mond","Intuition & Moon"],
          ["ᚆ Huath","Weißdorn","Hawthorn","Wandel & Geduld","Transformation"],
          ["ᚇ Duir","Eiche","Oak","Stärke & Standhaftigkeit","Strength & Stability"],
          ["ᚈ Tinne","Stechpalme","Holly","Gleichgewicht","Balance & Honor"],
          ["ᚉ Coll","Hasel","Hazel","Weisheit & Kreativität","Wisdom & Creativity"],
          ["ᚋ Muin","Weinrebe","Vine","Ernte & Freude","Harvest & Joy"],
          ["ᚌ Gort","Efeu","Ivy","Beharrlichkeit","Resilience"],
          ["ᚍ Ngetal","Schilf","Reed","Harmonie & Fokus","Harmony & Focus"],
          ["ᚏ Ruis","Holunder","Elder","Vollendung & Reife","Completion & Wisdom"]
        ];
        // Startet am 24. Dezember (je 28 Tage; 23. Dez = Tag außerhalb der Zeit)
        const y = now.getFullYear();
        let start = new Date(y, 11, 24, 0, 0, 0);
        if (now < start) start = new Date(y - 1, 11, 24, 0, 0, 0);
        const doy = Math.floor((now - start) / 86400000); // 0..365
        const tIdx = Math.min(12, Math.floor(doy / 28));
        const dayInTree = (doy % 28) + 1;
        const nextStart = new Date(start.getTime() + (tIdx + 1) * 28 * 86400000);
        const remSec = Math.max(0, Math.floor((nextStart - now) / 1000));
        const cur = trees[tIdx];
        const nxt = trees[(tIdx + 1) % 13];
        root.querySelector("#ogh-main").textContent = `${cur[0]} · ${isEn ? cur[2] : cur[1]}`;
        root.querySelector("#ogh-sub").textContent = `${isEn ? "Tree Month" : "Baummonat"} ${tIdx + 1}/13 · ${isEn ? "Day" : "Tag"} ${dayInTree}/28 · ${isEn ? cur[4] : cur[3]}`;
        root.querySelector("#ogh-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#ogh-clock").textContent = `${isEn ? "Next:" : "Nächster:"} ${isEn ? nxt[2] : nxt[1]} · ${localClock(now)}`;
        root.querySelector("#ogh-bar").style.width = Math.min(100, (dayInTree / 28) * 100).toFixed(2) + "%";
      }
    },

    // #200 MASTER 20-KALENDER-VERGLEICH (DAS GROSSE FINALE!)
    {
      id: "cal_master_compare",
      icon: "🏆",
      cat: "calendars",
      world: 16,
      name: { de: "20-Kalender-Master-Vergleich", en: "20-Calendar Master Grid" },
      desc: {
        de: "Modul #200! Sieh heute (oder jedes Wunschdatum) live in 20 verschiedenen Welt- & Spezialkalendern auf einen Blick!",
        en: "Module #200! View today (or any custom date) live across 20 world & specialty calendars side by side!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._customDate = null;
        root._renderAll = (now, isLive) => {
          const loc = ctx.loc();
          const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
          const jdn = gregorianToJDN(y, m, d);
          const jul = jdnToJulian(jdn);
          const doy = getDOY(now);
          const rd = jdn - 1721425;
          const ld = jdn - 2299160;
          const msd = Math.floor(((now.getTime() / 86400000 + 2440587.5) - 2405522.0028779) / 1.0274912517);
          const septDay = Math.floor((now - new Date(1993, 8, 1)) / 86400000) + 1;
          const gpsWk = Math.floor(((now.getTime() - Date.UTC(1980, 0, 6)) / 1000 + 18) / 604800);
          const byzYr = y + (m >= 9 ? 5509 : 5508);
          const armDiff = jdn - 1922868;
          const armYr = Math.floor(armDiff / 365) + 1;
          const badiYr = y - (m < 3 || (m === 3 && d < 20) ? 1844 : 1843);
          const rows = [
            ["📅 Gregorianisch", `${pad2(d)}.${pad2(m)}.${y} (${localClock(now)})`],
            ["📜 Julianisch (O.S.)", `${pad2(jul.day)}.${pad2(jul.month)}.${jul.year}`],
            ["🦕 Holozän (HE)", `${pad2(d)}.${pad2(m)}.${y + 10000} HE`],
            ["🏛️ Römisch (AUC)", `${y + 753} AUC`],
            ["👑 Byzantinisch", `${byzYr} Etos Kosmou`],
            ["🌷 Persisch (Jalali)", safeIntlShort(now, loc, "persian")],
            ["✡️ Hebräisch", safeIntlShort(now, loc, "hebrew")],
            ["☪️ Islamisch", safeIntlShort(now, loc, "islamic-umalqura")],
            ["🐉 Chinesisch", safeIntlShort(now, loc, "chinese")],
            ["🇯🇵 Japanisch", safeIntlShort(now, loc, "japanese")],
            ["🇪🇹 Äthiopisch", safeIntlShort(now, loc, "ethiopic")],
            ["☥ Koptisch", safeIntlShort(now, loc, "coptic")],
            ["🪷 Indisch (Saka)", safeIntlShort(now, loc, "indian")],
            ["🏯 Thai Buddhistisch", `${pad2(d)}.${pad2(m)}.${y + 543} BE`],
            ["🏮 Taiwan Minguo", `Minguo ${y - 1911}`],
            ["🇰🇷 Koreanisch Dangi", `${y + 2333} Dangi`],
            ["🌟 Bahá'í Badíʿ", `${badiYr} B.E.`],
            ["🦅 Armenisch", `${armYr} Thvakan`],
            ["🔴 Mars (MSD)", `Sol ${ctx.fmtNum(msd)}`],
            ["🛰️ GPS / RD / Sept93", `GPS W${gpsWk} · RD ${ctx.fmtNum(rd)} · LD ${ctx.fmtNum(ld)} · ${ctx.fmtNum(septDay)}. Sept. 93`]
          ];
          const grid = root.querySelector("#m200-grid");
          if (grid) {
            grid.innerHTML = rows.map(([k, v]) => `
              <div class="stat-pill" style="display:flex;justify-content:space-between;gap:8px;padding:7px 10px;text-align:left">
                <span style="color:var(--text-muted);font-size:11px">${k}</span>
                <strong style="color:var(--green);font-size:12px;text-align:right">${v}</strong>
              </div>
            `).join("");
          }
          const badge = root.querySelector("#m200-badge");
          if (badge) badge.textContent = isLive ? `LIVE · ${localClock(now)} · DOY ${doy}` : `${pad2(d)}.${pad2(m)}.${y} · DOY ${doy}`;
        };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "MODULE #200 · MASTER 20-CALENDAR LIVE COMPARATOR" : "MODUL #200 · MASTER 20-KALENDER-LIVE-VERGLEICH"}</div>
            <span class="radar-badge" id="m200-badge">LIVE</span>
          </div>
          <div class="oracle-row" style="margin-bottom:10px">
            <input type="date" id="m200-in" class="field-input" value="${NC.formatters.getLocalDateKey()}" style="max-width:190px">
            <button type="button" id="m200-live" class="capsule-btn secondary">${isEn ? "LIVE TODAY" : "LIVE HEUTE"}</button>
          </div>
          <div id="m200-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:6px"></div>
        `;
        root.querySelector("#m200-in").addEventListener("input", (e) => {
          if (e.target.value) {
            root._customDate = new Date(e.target.value + "T12:00:00");
            root._renderAll(root._customDate, false);
          }
        });
        root.querySelector("#m200-live").addEventListener("click", () => {
          root._customDate = null;
          root.querySelector("#m200-in").value = NC.formatters.getLocalDateKey();
          root._renderAll(new Date(), true);
        });
      },
      update(root) {
        if (!root._renderAll) return;
        if (root._customDate) return;
        root._renderAll(new Date(), true);
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
