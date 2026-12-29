/* ==========================================================================
   NEON CHRONOS – Formatierung & Zahl-in-Worten (Deutsch & Englisch)
   ========================================================================== */
(function (NC) {
  "use strict";

  function getLang() {
    return NC.i18n ? NC.i18n.getLang() : "de";
  }

  function getLocale() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  // ====================
  // DEUTSCHE ZAHL-IN-WORTEN (BIS TRILLIONEN)
  // ====================
  const deUnits = [
    "null", "eins", "zwei", "drei", "vier", "fünf",
    "sechs", "sieben", "acht", "neun", "zehn", "elf",
    "zwölf", "dreizehn", "vierzehn", "fünfzehn",
    "sechzehn", "siebzehn", "achtzehn", "neunzehn"
  ];

  const deTens = [
    "", "", "zwanzig", "dreißig", "vierzig",
    "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"
  ];

  const deLargeScales = [
    { value: 1000000000000000000n, sg: "eine Trillion",  pl: "Trillionen" },
    { value: 1000000000000000n,    sg: "eine Billiarde", pl: "Billiarden" },
    { value: 1000000000000n,       sg: "eine Billion",   pl: "Billionen" },
    { value: 1000000000n,          sg: "eine Milliarde", pl: "Milliarden" },
    { value: 1000000n,             sg: "eine Million",   pl: "Millionen" }
  ];

  function deUnder100(n, isPrefix = false) {
    if (n === 1) return isPrefix ? "ein" : "eins";
    if (n < 20) return deUnits[n];
    const t = Math.floor(n / 10);
    const u = n % 10;
    if (u === 0) return deTens[t];
    return (u === 1 ? "ein" : deUnits[u]) + "und" + deTens[t];
  }

  function deUnder1000(n, isPrefix = false) {
    if (n < 100) return deUnder100(n, isPrefix);
    const h = Math.floor(n / 100);
    const rest = n % 100;
    return (h === 1 ? "ein" : deUnits[h]) + "hundert" + (rest ? deUnder100(rest, isPrefix) : "");
  }

  function deUnderMillion(n) {
    if (n < 1000) return deUnder1000(n, false);
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    const tWord = thousands === 1 ? "eintausend" : deUnder1000(thousands, true) + "tausend";
    return tWord + (rest ? deUnder1000(rest, false) : "");
  }

  function numberToWordsDE(n) {
    if (n === 0n) return "null";
    if (n < 1000000n) return deUnderMillion(Number(n));
    if (n >= 1000000000000000000000n) return n.toLocaleString("de-DE");

    const parts = [];
    let rem = n;
    for (const scale of deLargeScales) {
      if (rem >= scale.value) {
        const chunk = Number(rem / scale.value);
        rem = rem % scale.value;
        if (chunk === 1) {
          parts.push(scale.sg);
        } else {
          const chunkWord = (chunk % 100 === 1)
            ? deUnder1000(chunk, true) + "e"
            : deUnder1000(chunk, false);
          parts.push(chunkWord + " " + scale.pl);
        }
      }
    }
    if (rem > 0n) parts.push(deUnderMillion(Number(rem)));
    return parts.join(" ");
  }

  // ====================
  // ENGLISCHE ZAHL-IN-WORTEN (BIS QUINTILLION)
  // ====================
  const enUnits = [
    "zero", "one", "two", "three", "four", "five",
    "six", "seven", "eight", "nine", "ten", "eleven",
    "twelve", "thirteen", "fourteen", "fifteen",
    "sixteen", "seventeen", "eighteen", "nineteen"
  ];

  const enTens = [
    "", "", "twenty", "thirty", "forty",
    "fifty", "sixty", "seventy", "eighty", "ninety"
  ];

  const enScales = [
    { value: 1000000000000000000n, name: "quintillion" },
    { value: 1000000000000000n,    name: "quadrillion" },
    { value: 1000000000000n,       name: "trillion" },
    { value: 1000000000n,          name: "billion" },
    { value: 1000000n,             name: "million" },
    { value: 1000n,                name: "thousand" }
  ];

  function enUnder1000(n) {
    if (n === 0) return "";
    const parts = [];
    if (n >= 100) {
      parts.push(enUnits[Math.floor(n / 100)] + " hundred");
      n %= 100;
    }
    if (n > 0) {
      if (n < 20) {
        parts.push(enUnits[n]);
      } else {
        const t = Math.floor(n / 10);
        const u = n % 10;
        parts.push(u === 0 ? enTens[t] : `${enTens[t]}-${enUnits[u]}`);
      }
    }
    return parts.join(" ");
  }

  function numberToWordsEN(n) {
    if (n === 0n) return "zero";
    if (n >= 1000000000000000000000n) return n.toLocaleString("en-US");

    const parts = [];
    let rem = n;
    for (const scale of enScales) {
      if (rem >= scale.value) {
        const chunk = Number(rem / scale.value);
        rem = rem % scale.value;
        parts.push(enUnder1000(chunk) + " " + scale.name);
      }
    }
    if (rem > 0n) parts.push(enUnder1000(Number(rem)));
    return parts.join(" ");
  }

  function numberToWords(n) {
    return getLang() === "en" ? numberToWordsEN(n) : numberToWordsDE(n);
  }

  // ====================
  // ZEIT-, DISTANZ- & ZAHLENFORMATIERUNG
  // ====================
  function formatNumber(n) {
    return n.toLocaleString(getLocale());
  }

  function formatDurationCompact(secVal) {
    const secBig = typeof secVal === "bigint" ? secVal : BigInt(Math.max(0, Math.floor(Number(secVal) || 0)));
    const s = secBig < 0n ? 0n : secBig;
    const days = s / 86400n;
    const hours = (s % 86400n) / 3600n;
    const mins = (s % 3600n) / 60n;
    const secs = s % 60n;
    const isEn = getLang() === "en";
    const loc = getLocale();

    const out = [];
    if (days > 0n) out.push(days.toLocaleString(loc) + (isEn ? "d" : " T"));
    if (hours > 0n || days > 0n) out.push(hours.toString() + (isEn ? "h" : " Std."));
    if (mins > 0n || hours > 0n || days > 0n) out.push(mins.toString() + (isEn ? "m" : " Min."));
    out.push(secs.toString() + (isEn ? "s" : " Sek."));
    return out.join(" ");
  }

  function formatDateTime(ts) {
    try {
      return new Date(ts).toLocaleString(getLocale(), {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    } catch {
      return "–";
    }
  }

  function formatDateFull(ts) {
    try {
      return new Date(ts).toLocaleString(getLocale(), {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    } catch {
      return "–";
    }
  }

  function formatDistanceKm(km) {
    const isEn = getLang() === "en";
    const loc = getLocale();
    if (km >= 1e9) return (km / 1e9).toLocaleString(loc, { maximumFractionDigits: 2 }) + (isEn ? "B km" : " Mrd. km");
    if (km >= 1e6) return (km / 1e6).toLocaleString(loc, { maximumFractionDigits: 2 }) + (isEn ? "M km" : " Mio. km");
    return Math.floor(km).toLocaleString(loc) + " km";
  }

  function formatDriftMm(mm) {
    const loc = getLocale();
    if (mm >= 1000) return (mm / 1000).toLocaleString(loc, { maximumFractionDigits: 2 }) + " m";
    if (mm >= 10) return (mm / 10).toLocaleString(loc, { maximumFractionDigits: 2 }) + " cm";
    if (mm >= 0.01) return mm.toLocaleString(loc, { maximumFractionDigits: 3 }) + " mm";
    return (mm * 1000).toLocaleString(loc, { maximumFractionDigits: 1 }) + " µm";
  }

  function formatLargeCount(num) {
    const isEn = getLang() === "en";
    const loc = getLocale();
    if (num >= 1e9) return (num / 1e9).toLocaleString(loc, { maximumFractionDigits: 2 }) + (isEn ? "B" : " Mrd.");
    if (num >= 1e6) return (num / 1e6).toLocaleString(loc, { maximumFractionDigits: 2 }) + (isEn ? "M" : " Mio.");
    return Math.floor(num).toLocaleString(loc);
  }

  function getLocalDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatDateKey(key) {
    const parts = key.split("-");
    if (parts.length !== 3) return key;
    return getLang() === "en"
      ? `${parts[0]}-${parts[1]}-${parts[2]}`
      : `${parts[2]}.${parts[1]}.${parts[0]}`;
  }

  NC.formatters = {
    numberToWords,
    formatNumber,
    formatDurationCompact,
    formatDateTime,
    formatDateFull,
    formatDistanceKm,
    formatDriftMm,
    formatLargeCount,
    getLocalDateKey,
    formatDateKey
  };
})(window.NeonChronos = window.NeonChronos || {});
