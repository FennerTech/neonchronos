/* ==========================================================================
   NEON CHRONOS – Welt 13: 10 Lebende Welt- & Kulturkalender (#161–#170)
   ALLE mit authentischer Ortszeit-Live-Uhr & sekundengenauer Anzeige!
   100 % lokal, DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function safeIntlCal(date, locale, cal) {
    try {
      return new Intl.DateTimeFormat(`${locale}-u-ca-${cal}`, {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      }).format(date);
    } catch {
      return null;
    }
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

  function gregorianToJDN(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const y2 = y + 4800 - a;
    const m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  NC.ext.registerWorld([
    // #161 PERSISCHER SONNENKALENDER (JALALI) + TEHERAN-UHR & NOWRUZ
    {
      id: "cal_persian",
      icon: "🌷",
      cat: "calendars",
      world: 13,
      name: { de: "Persischer Kalender", en: "Persian Jalali Calendar" },
      desc: {
        de: "Sonnen-Hidschra-Kalender (Iran/Afghanistan), Teheran-Live-Uhr & Countdown bis Nowruz.",
        en: "Solar Hijri calendar (Iran/Afghanistan), Tehran live clock & countdown to Nowruz."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PERSIAN SOLAR HIJRI (JALALI) + TEHRAN LIVE CLOCK" : "PERSISCHER SONNENKALENDER (JALALI) + TEHERAN-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SOLAR HIJRI DATE" : "PERSISCHES DATUM"}</div><div class="yc-big" id="per-main" style="font-size:clamp(15px,2.3vw,21px)">–</div><div class="mod-card-desc" id="per-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "TEHRAN LIVE (UTC+3:30) · NOWRUZ" : "TEHERAN LIVE (UTC+3:30) · NOWRUZ"}</div><div class="yc-big" id="per-clock">00:00:00</div><div class="mod-card-desc" id="per-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "One of the most astronomically accurate solar calendars on Earth – New Year begins at the exact vernal equinox." : "Einer der astronomisch präzisesten Sonnenkalender der Welt – Neujahr (Nowruz) beginnt exakt zur Frühlings-Tagundnachtgleiche."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const intlStr = safeIntlCal(now, ctx.loc(), "persian");
        const y = now.getFullYear();
        let nextNowruz = new Date(y, 2, 20, 12, 0, 0);
        if (nextNowruz <= now) nextNowruz = new Date(y + 1, 2, 20, 12, 0, 0);
        const remSec = Math.max(0, Math.floor((nextNowruz - now) / 1000));
        const shYear = y - (now.getMonth() < 2 || (now.getMonth() === 2 && now.getDate() < 20) ? 622 : 621);
        root.querySelector("#per-main").textContent = intlStr || `Solar Hijri ${shYear}`;
        root.querySelector("#per-sub").textContent = `${isEn ? "Solar Hijri Year" : "Sonnen-Hidschra-Jahr"} ${shYear} SH`;
        root.querySelector("#per-clock").textContent = safeZoneClock(now, "Asia/Tehran", 210);
        root.querySelector("#per-cd").textContent = `${isEn ? "Until Nowruz:" : "Bis Nowruz:"} ${ctx.fmtDur(remSec)}`;
      }
    },

    // #162 ÄTHIOPISCHER KALENDER + ECHTE ÄTHIOPISCHE 6-UHR-UHR
    {
      id: "cal_ethiopian",
      icon: "🇪🇹",
      cat: "calendars",
      world: 13,
      name: { de: "Äthiopischer Kalender", en: "Ethiopian Calendar & Clock" },
      desc: {
        de: "13 Monate (7–8 Jahre „zurück“) + echte äthiopische Uhr, bei der Sonnenaufgang 06:00 = 00:00 ist!",
        en: "13 months (7–8 years behind) + authentic Ethiopian clock where sunrise 06:00 = 00:00!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ETHIOPIAN 13-MONTH CALENDAR + 6-HOUR SHIFTED CLOCK" : "ÄTHIOPISCHER 13-MONATE-KALENDER + ECHTE ÄTHIOPISCHE UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "ETHIOPIAN DATE (GE'EZ)" : "ÄTHIOPISCHES DATUM (GE'EZ)"}</div><div class="yc-big" id="eth-main" style="font-size:clamp(15px,2.3vw,21px)">–</div><div class="mod-card-desc" id="eth-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "ETHIOPIAN CLOCK (ADDIS ABABA)" : "ÄTHIOPISCHE UHRZEIT (ADDIS ABEBA)"}</div><div class="yc-big" id="eth-clock">00:00:00</div><div class="mod-card-desc" id="eth-std" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "In Ethiopia the day starts at dawn: 07:00 international time is 1:00 Ethiopian daytime!" : "In Äthiopien beginnt der Tag bei Sonnenaufgang: 07:00 Uhr bei uns ist 1:00 Uhr äthiopische Tageszeit!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const intlStr = safeIntlCal(now, ctx.loc(), "ethiopic");
        // Addis Abeba = UTC+3
        const addis = new Date(now.getTime() + 180 * 60000);
        const h24 = addis.getUTCHours(), m = addis.getUTCMinutes(), s = addis.getUTCSeconds();
        const isDay = h24 >= 6 && h24 < 18;
        let ethH = (h24 + 18) % 12;
        if (ethH === 0) ethH = 12;
        const ethYear = now.getFullYear() - (now.getMonth() < 8 || (now.getMonth() === 8 && now.getDate() < 11) ? 8 : 7);
        root.querySelector("#eth-main").textContent = intlStr || `${isEn ? "Year" : "Jahr"} ${ethYear} E.C.`;
        root.querySelector("#eth-sub").textContent = `${isEn ? "12×30 days + Pagume (5/6 days) · Year" : "12×30 Tage + Pagume (5/6 Tage) · Jahr"} ${ethYear}`;
        root.querySelector("#eth-clock").textContent = `${isDay ? "☀️" : "🌙"} ${pad2(ethH)}:${pad2(m)}:${pad2(s)}`;
        root.querySelector("#eth-std").textContent = `${isEn ? (isDay ? "Daytime" : "Nighttime") : (isDay ? "Tageszeit" : "Nachtzeit")} · ${isEn ? "Standard Addis:" : "Standard Addis:"} ${pad2(h24)}:${pad2(m)}:${pad2(s)}`;
      }
    },

    // #163 KOPTISCHER KALENDER (ALEXANDRINISCH)
    {
      id: "cal_coptic",
      icon: "☥",
      cat: "calendars",
      world: 13,
      name: { de: "Koptischer Kalender", en: "Coptic Alexandrian Cal." },
      desc: {
        de: "Ära der Märtyrer seit 284 n. Chr., 13 Monate (Thout bis Nasie) + Kairo-Live-Uhr & Nayrouz.",
        en: "Era of Martyrs since 284 AD, 13 months (Thout to Nasie) + Cairo live clock & Nayrouz."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "COPTIC CALENDAR (ERA OF MARTYRS) + CAIRO LIVE CLOCK" : "KOPTISCHER KALENDER (ÄRA DER MÄRTYRER) + KAIRO-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "COPTIC DATE (ANNO MARTYRUM)" : "KOPTISCHES DATUM (A.M.)"}</div><div class="yc-big" id="cop-main" style="font-size:clamp(15px,2.3vw,21px)">–</div><div class="mod-card-desc" id="cop-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "CAIRO LIVE · UNTIL NAYROUZ" : "KAIRO LIVE · BIS NAYROUZ"}</div><div class="yc-big" id="cop-clock">00:00:00</div><div class="mod-card-desc" id="cop-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Direct descendant of the Ancient Egyptian calendar, stabilized with a leap day every 4 years." : "Direkter Nachfahre des altägyptischen Kalenders – durch einen Schalttag alle 4 Jahre fest im Sonnenjahr verankert."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const intlStr = safeIntlCal(now, ctx.loc(), "coptic");
        const y = now.getFullYear();
        let nextNay = new Date(y, 8, 11, 0, 0, 0);
        if (nextNay <= now) nextNay = new Date(y + 1, 8, 11, 0, 0, 0);
        const amYear = y - (now < new Date(y, 8, 11) ? 284 : 283);
        const remSec = Math.max(0, Math.floor((nextNay - now) / 1000));
        root.querySelector("#cop-main").textContent = intlStr || `${amYear} A.M.`;
        root.querySelector("#cop-sub").textContent = `${isEn ? "Era of Martyrs" : "Ära der Märtyrer"}: ${amYear} A.M.`;
        root.querySelector("#cop-clock").textContent = safeZoneClock(now, "Africa/Cairo", 120);
        root.querySelector("#cop-cd").textContent = `${isEn ? "Until Nayrouz (Sept 11):" : "Bis Nayrouz (11. Sept.):"} ${ctx.fmtDur(remSec)}`;
      }
    },

    // #164 INDISCHER NATIONALKALENDER (SAKA) + VEDISCHE GHATIKA-UHR
    {
      id: "cal_indian_saka",
      icon: "🪷",
      cat: "calendars",
      world: 13,
      name: { de: "Indischer Saka-Kalender", en: "Indian Saka & Ghatika" },
      desc: {
        de: "Offizieller indischer Saka-Kalender (Chaitra–Phalguna) + IST-Uhr & vedische 60-Ghatika-Uhr!",
        en: "Official Indian National Saka calendar + IST clock & Vedic 60-Ghatika / 60-Pala clock!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "INDIAN NATIONAL SAKA CALENDAR + VEDIC GHATIKA CLOCK" : "INDISCHER SAKA-KALENDER + VEDISCHE GHATIKA-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "SAKA ERA DATE" : "SAKA-ÄRA-DATUM"}</div><div class="yc-big" id="ind-main" style="font-size:clamp(15px,2.3vw,21px)">–</div><div class="mod-card-desc" id="ind-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "VEDIC GHATIKA:PALA (60:60) · IST" : "VEDISCHE GHATIKA:PALA (60:60) · IST"}</div><div class="yc-big" id="ind-clock">00:00:00</div><div class="mod-card-desc" id="ind-ist" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "1 Hindu day = 60 Ghatikas (24 min each) × 60 Palas (24 sec each) × 60 Vipalas (0.4 sec)." : "1 vedischer Tag = 60 Ghatikas (je 24 Min.) × 60 Palas (je 24 Sek.) × 60 Vipalas (0,4 Sek.)."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const intlStr = safeIntlCal(now, ctx.loc(), "indian");
        const sakaYear = now.getFullYear() - (now.getMonth() < 2 || (now.getMonth() === 2 && now.getDate() < 22) ? 79 : 78);
        // IST = UTC+5:30; vedischer Tag startet bei Sonnenaufgang ~06:00 IST
        const ist = new Date(now.getTime() + 330 * 60000);
        const secSince6 = ((ist.getUTCHours() * 3600 + ist.getUTCMinutes() * 60 + ist.getUTCSeconds() - 21600) + 86400) % 86400;
        const totalVipala = Math.floor(secSince6 / 0.4);
        const ghatika = Math.floor(totalVipala / 3600);
        const pala = Math.floor((totalVipala % 3600) / 60);
        const vipala = totalVipala % 60;
        root.querySelector("#ind-main").textContent = intlStr || `Saka ${sakaYear}`;
        root.querySelector("#ind-sub").textContent = `${isEn ? "Saka Era Year" : "Saka-Jahr"} ${sakaYear}`;
        root.querySelector("#ind-clock").textContent = `${pad2(ghatika)}:${pad2(pala)}:${pad2(vipala)}`;
        root.querySelector("#ind-ist").textContent = `IST (UTC+5:30): ${safeZoneClock(now, "Asia/Kolkata", 330)}`;
      }
    },

    // #165 VIKRAM-SAMVAT-KALENDER (NEPAL, UTC+5:45)
    {
      id: "cal_vikram_samvat",
      icon: "🏔️",
      cat: "calendars",
      world: 13,
      name: { de: "Vikram Samvat (Nepal)", en: "Vikram Samvat (Nepal)" },
      desc: {
        de: "Rund 57 Jahre voraus (2083 BS!) + seltene Kathmandu-Live-Uhr in der Zeitzone UTC+5:45.",
        en: "~57 years ahead (2083 BS!) + rare Kathmandu live clock in the UTC+5:45 time zone."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "VIKRAM SAMVAT (NEPAL) + KATHMANDU UTC+5:45 CLOCK" : "VIKRAM SAMVAT (NEPAL) + KATHMANDU-UHR (UTC+5:45)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">BIKRAM SAMBAT (BS)</div><div class="yc-big" id="vik-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="vik-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "KATHMANDU LIVE (UTC+5:45)" : "KATHMANDU LIVE (UTC+5:45)"}</div><div class="yc-big" id="vik-clock">00:00:00</div><div class="mod-card-desc" id="vik-cd" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Nepal is one of only three places on Earth using a :45-minute UTC offset – and lives ~57 years ahead in Bikram Sambat." : "Nepal nutzt eine der seltensten Zeitzonen der Welt (UTC+5:45) und lebt im Bikram-Sambat-Kalender rund 57 Jahre voraus!"}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const y = now.getFullYear();
        // Nepalesisches Neujahr (1. Baisakh) liegt um den 14. April
        const afterMidApr = now.getMonth() > 3 || (now.getMonth() === 3 && now.getDate() >= 14);
        const bsYear = y + (afterMidApr ? 57 : 56);
        const months = ["Baisakh","Jestha","Ashadh","Shrawan","Bhadra","Ashwin","Kartik","Mangsir","Poush","Magh","Falgun","Chaitra"];
        const refStart = new Date(afterMidApr ? y : y - 1, 3, 14, 0, 0, 0);
        const nextNY = new Date(afterMidApr ? y + 1 : y, 3, 14, 0, 0, 0);
        const dayInYr = Math.floor((now - refStart) / 86400000);
        const mIdx = Math.min(11, Math.floor(dayInYr / 30.44));
        const mDay = Math.max(1, Math.floor(dayInYr - mIdx * 30.44) + 1);
        const remSec = Math.max(0, Math.floor((nextNY - now) / 1000));
        root.querySelector("#vik-main").textContent = `${mDay}. ${months[mIdx]} ${bsYear} BS`;
        root.querySelector("#vik-sub").textContent = `${isEn ? "57 years ahead of Gregorian" : "57 Jahre vor dem Gregorianischen Kalender"}`;
        root.querySelector("#vik-clock").textContent = safeZoneClock(now, "Asia/Kathmandu", 345);
        root.querySelector("#vik-cd").textContent = `${isEn ? "Until Baisakh 1:" : "Bis Neujahr (1. Baisakh):"} ${ctx.fmtDur(remSec)}`;
      }
    },

    // #166 THAILÄNDISCHER BUDDHISTISCHER KALENDER + 6-STD-UHR
    {
      id: "cal_thai_buddhist",
      icon: "🏯",
      cat: "calendars",
      world: 13,
      name: { de: "Thai Buddhistischer Kal.", en: "Thai Buddhist & 6h Clock" },
      desc: {
        de: "Buddhistische Ära (+543 Jahre = 2569 BE) + Bangkok-Live-Uhr & traditionelle 6-Stunden-Perioden!",
        en: "Buddhist Era (+543 years = 2569 BE) + Bangkok live clock & traditional Thai 6-hour clock!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "THAI BUDDHIST CALENDAR (+543) + TRADITIONAL 6-HOUR CLOCK" : "THAILÄNDISCHER BUDDHISTISCHER KALENDER + 6-STUNDEN-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "BUDDHIST ERA (B.E.)" : "BUDDHISTISCHE ÄRA (B.E.)"}</div><div class="yc-big" id="tha-main" style="font-size:clamp(15px,2.3vw,21px)">–</div><div class="mod-card-desc" id="tha-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "BANGKOK LIVE (ICT, UTC+7)" : "BANGKOK LIVE (ICT, UTC+7)"}</div><div class="yc-big" id="tha-clock">00:00:00</div><div class="mod-card-desc" id="tha-6h" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Thailand splits the day into four 6-hour quarters (Ti, Mong Chao, Bai, Thum) instead of AM/PM." : "Im Alltag teilt Thailand den Tag in vier 6-Stunden-Blöcke (Ti, Mong Chao, Bai, Thum) statt 12-Stunden-AM/PM."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const intlStr = safeIntlCal(now, ctx.loc(), "buddhist");
        const beYear = now.getFullYear() + 543;
        const bkk = new Date(now.getTime() + 420 * 60000);
        const h = bkk.getUTCHours(), m = bkk.getUTCMinutes();
        let period;
        if (h === 0) period = isEn ? "Thiang Khuen (Midnight)" : "Thiang Khuen (Mitternacht)";
        else if (h < 6) period = `Ti ${h} (${isEn ? "Night" : "Nacht"} ${h}/5)`;
        else if (h < 12) period = `${h} Mong Chao (${isEn ? "Morning" : "Morgen"})`;
        else if (h === 12) period = isEn ? "Thiang Wan (Noon)" : "Thiang Wan (Mittag)";
        else if (h < 16) period = `Bai ${h - 12} Mong (${isEn ? "Early Afternoon" : "Nachmittag"})`;
        else if (h < 19) period = `${h - 12} Mong Yen (${isEn ? "Late Afternoon" : "Spätnachmittag"})`;
        else period = `${h - 18} Thum (${isEn ? "Evening" : "Abend"})`;
        root.querySelector("#tha-main").textContent = intlStr || `${now.getDate()}.${now.getMonth() + 1}.${beYear} BE`;
        root.querySelector("#tha-sub").textContent = `${isEn ? "Buddhist Era" : "Buddhistisches Jahr"}: ${beYear} BE (พ.ศ. ${beYear})`;
        root.querySelector("#tha-clock").textContent = safeZoneClock(now, "Asia/Bangkok", 420);
        root.querySelector("#tha-6h").textContent = `6h-System: ${period} (${pad2(m)} min)`;
      }
    },

    // #167 TAIWAN MINGUO-KALENDER (REPUBLIK-ÄRA SEIT 1912)
    {
      id: "cal_taiwan_minguo",
      icon: "🏮",
      cat: "calendars",
      world: 13,
      name: { de: "Taiwan Minguo-Kalender", en: "Taiwan Minguo Calendar" },
      desc: {
        de: "Zählt die Jahre ab 1912 (Minguo 115 = 2026) + Taipeh-Live-Uhr & Datums-Umrechner.",
        en: "Counts years since 1912 (Minguo 115 = 2026) + live Taipei clock & date converter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "TAIWAN MINGUO CALENDAR (SINCE 1912) + TAIPEI CLOCK" : "TAIWAN MINGUO-KALENDER (SEIT 1912) + TAIPEH-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "MINGUO DATE (ROC)" : "MINGUO-DATUM (ROC)"}</div><div class="yc-big" id="tw-main" style="font-size:clamp(15px,2.3vw,21px)">–</div><div class="mod-card-desc" id="tw-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "TAIPEI LIVE (CST, UTC+8)" : "TAIPEH LIVE (CST, UTC+8)"}</div><div class="yc-big" id="tw-clock">00:00:00</div><div class="mod-card-desc" id="tw-sec" style="margin-top:4px">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "CONVERT ANY YEAR TO MINGUO" : "JAHR IN MINGUO UMRECHNEN"}</div>
            <div class="oracle-row"><input type="number" id="tw-yr" class="field-input" value="${new Date().getFullYear()}" style="max-width:140px"><span class="radar-badge" id="tw-conv">–</span></div>
          </div>
        `;
        const updConv = () => {
          const v = parseInt(root.querySelector("#tw-yr").value, 10);
          if (!Number.isFinite(v)) return;
          const m = v - 1911;
          root.querySelector("#tw-conv").textContent = m >= 1 ? `Minguo ${m} (民國 ${m} 年)` : `${isEn ? "Before Minguo" : "Vor Minguo"} ${1 - m}`;
        };
        root.querySelector("#tw-yr").addEventListener("input", updConv);
        updConv();
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const intlStr = safeIntlCal(now, ctx.loc(), "roc");
        const mYear = now.getFullYear() - 1911;
        const secSince1912 = Math.floor((now.getTime() - Date.UTC(1912, 0, 1)) / 1000);
        root.querySelector("#tw-main").textContent = intlStr || `Minguo ${mYear}`;
        root.querySelector("#tw-sub").textContent = `民國 ${mYear} 年 · ${isEn ? "Year" : "Jahr"} ${mYear} ${isEn ? "since 1912" : "seit 1912"}`;
        root.querySelector("#tw-clock").textContent = safeZoneClock(now, "Asia/Taipei", 480);
        root.querySelector("#tw-sec").textContent = `${ctx.fmtNum(secSince1912)} s ${isEn ? "since Minguo 1" : "seit Minguo 1"}`;
      }
    },

    // #168 BAHÁ'Í BADÍʿ-KALENDER (19 MONATE × 19 TAGE)
    {
      id: "cal_bahai",
      icon: "🌟",
      cat: "calendars",
      world: 13,
      name: { de: "Bahá'í 19×19-Kalender", en: "Bahá'í 19×19 Calendar" },
      desc: {
        de: "Perfekte Symmetrie: 19 Monate à 19 Tage + Ayyám-i-Há-Schalttage + Sonnenuntergangs-Countdown.",
        en: "Perfect symmetry: 19 months × 19 days + Ayyám-i-Há intercalary days + sunset countdown."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "BAHÁ'Í BADÍʿ CALENDAR (19×19) + SUNSET DAY-CHANGE" : "BAHÁ'Í BADÍʿ-KALENDER (19×19) + SONNENUNTERGANG-COUNTDOWN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "BADÍʿ DATE (19 MONTHS × 19 DAYS)" : "BADÍʿ-DATUM (19 MONATE × 19 TAGE)"}</div><div class="yc-big" id="bah-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="bah-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "NEXT DAY AT SUNSET (~18:00)" : "TAGESWECHSEL BEI SONNENUNTERGANG"}</div><div class="yc-big" id="bah-cd">00:00:00</div><div class="mod-card-desc" id="bah-vahid" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="bah-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const months = [
          ["Bahá","Herrlichkeit","Splendour"],["Jalál","Ruhm","Glory"],["Jamál","Schönheit","Beauty"],
          ["ʿAẓamat","Größe","Grandeur"],["Núr","Licht","Light"],["Raḥmat","Barmherzigkeit","Mercy"],
          ["Kalimát","Worte","Words"],["Kamál","Vollkommenheit","Perfection"],["Asmáʾ","Namen","Names"],
          ["ʿIzzat","Macht","Might"],["Mashíyyat","Wille","Will"],["ʿIlm","Wissen","Knowledge"],
          ["Qudrat","Kraft","Power"],["Qawl","Rede","Speech"],["Masáʾil","Fragen","Questions"],
          ["Sharaf","Ehre","Honour"],["Sulṭán","Herrschaft","Sovereignty"],["Mulk","Hoheit","Dominion"],
          ["ʿAláʾ","Erhabenheit","Loftiness"]
        ];
        const y = now.getFullYear();
        let nawRuz = new Date(y, 2, 20, 0, 0, 0);
        let beYear = y - 1843;
        if (now < nawRuz) { nawRuz = new Date(y - 1, 2, 20, 0, 0, 0); beYear = y - 1844; }
        const doy = Math.floor((now - nawRuz) / 86400000); // 0..365
        const isLeap = ((y + 1) % 4 === 0 && (y + 1) % 100 !== 0) || (y + 1) % 400 === 0;
        const ayyamLen = isLeap ? 5 : 4;
        let main, sub;
        if (doy < 342) {
          const m = Math.floor(doy / 19), d = (doy % 19) + 1;
          main = `${d}. ${months[m][0]} · ${beYear} B.E.`;
          sub = `${isEn ? "Month" : "Monat"} ${m + 1}/19 (${isEn ? months[m][2] : months[m][1]})`;
        } else if (doy < 342 + ayyamLen) {
          main = `Ayyám-i-Há ${doy - 341}/${ayyamLen} · ${beYear} B.E.`;
          sub = isEn ? "Intercalary Days of Hospitality" : "Schalttage der Gastfreundschaft";
        } else {
          const d = doy - (342 + ayyamLen) + 1;
          main = `${d}. ${months[18][0]} · ${beYear} B.E.`;
          sub = `${isEn ? "Month 19/19 (Fasting Month)" : "Monat 19/19 (Fastenmonat)"}`;
        }
        const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 18, 0, 0);
        if (target <= now) target.setDate(target.getDate() + 1);
        const remSec = Math.max(0, Math.floor((target - now) / 1000));
        const vahid = Math.floor((beYear - 1) / 19) + 1;
        const vahidYr = ((beYear - 1) % 19) + 1;
        root.querySelector("#bah-main").textContent = main;
        root.querySelector("#bah-sub").textContent = sub;
        root.querySelector("#bah-cd").textContent = ctx.fmtDur(remSec);
        root.querySelector("#bah-vahid").textContent = `Váḥid ${vahid}, ${isEn ? "Year" : "Jahr"} ${vahidYr}/19 · ${ctx.fmtNum(remSec)} s`;
        root.querySelector("#bah-bar").style.width = Math.min(100, (doy + 1) / 365 * 100).toFixed(2) + "%";
      }
    },

    // #169 ARMENISCHER KALENDER (EPOCHE 552 N. CHR.)
    {
      id: "cal_armenian",
      icon: "🦅",
      cat: "calendars",
      world: 13,
      name: { de: "Armenischer Kalender", en: "Armenian Calendar" },
      desc: {
        de: "Wandeljahr seit 552 n. Chr. (12×30 Tage Nawasard–Hrotits + 5 Aveleac) + Jerewan-Live-Uhr.",
        en: "365-day calendar since 552 AD (12×30 days Nawasard–Hrotits + 5 Aveleac) + Yerevan clock."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ARMENIAN CALENDAR (EPOCH 552 AD) + YEREVAN CLOCK" : "ARMENISCHER KALENDER (EPOCHE 552 N. CHR.) + JEREWAN-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "ARMENIAN DATE (THVAKAN)" : "ARMENISCHES DATUM"}</div><div class="yc-big" id="arm-main" style="font-size:clamp(16px,2.4vw,22px)">–</div><div class="mod-card-desc" id="arm-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "YEREVAN LIVE (AMT, UTC+4)" : "JEREWAN LIVE (AMT, UTC+4)"}</div><div class="yc-big" id="arm-clock">00:00:00</div><div class="mod-card-desc" id="arm-day" style="margin-top:4px">–</div></div>
          </div>
          <div class="year-bar-wrap"><div class="year-bar-fill" id="arm-bar"></div></div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const jdn = gregorianToJDN(now.getFullYear(), now.getMonth() + 1, now.getDate());
        const diff = jdn - 1922868; // 11. Juli 552 jul. = 1. Nawasard Jahr 1
        const year = Math.floor(diff / 365) + 1;
        const doy = ((diff % 365) + 365) % 365;
        const months = ["Nawasard","Hoṙi","Sahmi","Trē","Kʿałocʿ","Aracʿ","Mehekan","Areg","Ahekan","Mareri","Margacʿ","Hroticʿ"];
        const main = doy >= 360
          ? `Aveleacʿ ${doy - 359}/5 · ${year}`
          : `${(doy % 30) + 1}. ${months[Math.floor(doy / 30)]} ${year}`;
        root.querySelector("#arm-main").textContent = main;
        root.querySelector("#arm-sub").textContent = `${isEn ? "Armenian Era Year" : "Armenisches Jahr"} ${year} (ԹՎ ${year})`;
        root.querySelector("#arm-clock").textContent = safeZoneClock(now, "Asia/Yerevan", 240);
        root.querySelector("#arm-day").textContent = `${isEn ? "Day" : "Tag"} ${doy + 1} / 365 (${((doy + 1) / 365 * 100).toFixed(1)} %)`;
        root.querySelector("#arm-bar").style.width = ((doy + 1) / 365 * 100).toFixed(2) + "%";
      }
    },

    // #170 KOREANISCHER DANGUN-KALENDER (DANGI + 2333)
    {
      id: "cal_korean_dangi",
      icon: "🇰🇷",
      cat: "calendars",
      world: 13,
      name: { de: "Koreanischer Dangi-Kal.", en: "Korean Dangun Calendar" },
      desc: {
        de: "Zählt ab Reichsgründung 2333 v. Chr. (4359 Dangi!) + Seoul-Uhr & 12 koreanische Doppelstunden.",
        en: "Counts from 2333 BC founding (4359 Dangi!) + live Seoul clock & 12 Korean zodiac double-hours."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "KOREAN DANGUN CALENDAR (DANGI) + LIVE SEOUL CLOCK" : "KOREANISCHER DANGUN-KALENDER (DANGI) + SEOUL-LIVE-UHR"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "DANGI YEAR (SINCE 2333 BC)" : "DANGI-JAHR (SEIT 2333 V. CHR.)"}</div><div class="yc-big" id="kor-main">–</div><div class="mod-card-desc" id="kor-sub" style="margin-top:4px;color:var(--cyan)">–</div></div>
            <div class="yc-card"><div class="yc-kicker">${isEn ? "SEOUL LIVE (KST, UTC+9)" : "SEOUL LIVE (KST, UTC+9)"}</div><div class="yc-big" id="kor-clock">00:00:00</div><div class="mod-card-desc" id="kor-sijin" style="margin-top:4px">–</div></div>
          </div>
          <div class="mod-card-desc">${isEn ? "Official calendar of South Korea until 1961 (Dangi = Gregorian Year + 2333)." : "Bis 1961 offizieller Kalender Südkoreas (Dangi = Gregorianisches Jahr + 2333)."}</div>
        `;
      },
      update(root, ctx) {
        const now = new Date();
        const isEn = ctx.lang() === "en";
        const dangi = now.getFullYear() + 2333;
        const seoul = new Date(now.getTime() + 540 * 60000);
        const sh = seoul.getUTCHours();
        const sijin = [
          ["Ja-si (자시)","Ratte","Rat"],["Chuk-si (축시)","Büffel","Ox"],["In-si (인시)","Tiger","Tiger"],
          ["Myo-si (묘시)","Hase","Rabbit"],["Jin-si (진시)","Drache","Dragon"],["Sa-si (사시)","Schlange","Snake"],
          ["O-si (오시)","Pferd","Horse"],["Mi-si (미시)","Schaf","Goat"],["Sin-si (신시)","Affe","Monkey"],
          ["Yu-si (유시)","Hahn","Rooster"],["Sul-si (술시)","Hund","Dog"],["Hae-si (해시)","Schwein","Pig"]
        ];
        const idx = Math.floor(((sh + 1) % 24) / 2);
        root.querySelector("#kor-main").textContent = `${ctx.fmtNum(dangi)} Dangi`;
        root.querySelector("#kor-sub").textContent = `단기 ${dangi}년 · ${pad2(seoul.getUTCDate())}.${pad2(seoul.getUTCMonth() + 1)}.${dangi}`;
        root.querySelector("#kor-clock").textContent = safeZoneClock(now, "Asia/Seoul", 540);
        root.querySelector("#kor-sijin").textContent = `12-Sijin: ${sijin[idx][0]} (${isEn ? sijin[idx][2] : sijin[idx][1]})`;
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
