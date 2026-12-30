/* ==========================================================================
   NEON CHRONOS – Zahlenmuster-Radar (Erkennung, Vorhersage & Rückblick)
   ========================================================================== */
(function (NC) {
  "use strict";

  function reverseString(str) {
    return str.split("").reverse().join("");
  }

  function detectPattern(n) {
    if (n < 100n) return null;
    const s = n.toString();

    if (s.length >= 3 && /^(\d)\1+$/.test(s)) {
      return "SCHNAPSZAHL";
    }
    if ((n & (n - 1n)) === 0n) {
      return "ZWEIERPOTENZ";
    }
    if (s.length >= 3 && s === reverseString(s)) {
      return "PALINDROM";
    }
    if (s.length >= 4) {
      let asc = true;
      let desc = true;
      for (let i = 1; i < s.length; i++) {
        const diff = s.charCodeAt(i) - s.charCodeAt(i - 1);
        if (diff !== 1) asc = false;
        if (diff !== -1) desc = false;
      }
      if (asc || desc) return "ZAHLENFOLGE";
    }
    if (n % 1000000n === 0n) return "MILLIONEN-MARKE";
    if (n % 100000n === 0n) return "HUNDERTTAUSENDER";
    if (n % 10000n === 0n) return "ZEHNTAUSENDER";
    if (n % 1000n === 0n) return "RUNDER TAUSENDER";

    return null;
  }

  function nextRepdigit(n) {
    const s = n.toString();
    const len = Math.max(3, s.length);
    for (let d = 1; d <= 9; d++) {
      const cand = BigInt(String(d).repeat(len));
      if (cand > n) return cand;
    }
    return BigInt("1".repeat(len + 1));
  }

  function nextPalindrome(n) {
    if (n < 101n) return 101n;
    const s = n.toString();
    const len = s.length;
    const halfLen = Math.ceil(len / 2);
    const left = s.slice(0, halfLen);

    const buildPal = (leftStr, totalLen) => {
      const right = totalLen % 2 === 0
        ? reverseString(leftStr)
        : reverseString(leftStr.slice(0, -1));
      return BigInt(leftStr + right);
    };

    const cand1 = buildPal(left, len);
    if (cand1 > n) return cand1;

    const nextLeft = (BigInt(left) + 1n).toString();
    if (nextLeft.length > halfLen) {
      return (10n ** BigInt(len)) + 1n;
    }
    return buildPal(nextLeft, len);
  }

  function nextPowerOfTwo(n) {
    if (n < 128n) return 128n;
    const bits = n.toString(2).length;
    return 1n << BigInt(bits);
  }

  function nextRoundMark(n) {
    const step = n < 100000n ? 1000n : 10000n;
    return ((n / step) + 1n) * step;
  }

  function computeNextPattern(n) {
    const candidates = [
      { value: nextRepdigit(n),   label: "Schnapszahl",  priority: 1 },
      { value: nextPowerOfTwo(n), label: "Zweierpotenz", priority: 2 },
      { value: nextPalindrome(n), label: "Palindrom",    priority: 3 },
      { value: nextRoundMark(n),  label: "Runde Marke",  priority: 4 }
    ];

    candidates.sort((a, b) => {
      if (a.value < b.value) return -1;
      if (a.value > b.value) return 1;
      return a.priority - b.priority;
    });

    return candidates[0];
  }

  /**
   * Findet markante Zahlenmuster, die während einer Abwesenheit überschritten wurden.
   * Laufzeit ist stets durch kleine Schrittgrenzen gedeckelt – auch bei jahrelanger Abwesenheit.
   */
  function findCrossedPatterns(fromExclusive, toInclusive, maxEntries = 10) {
    if (toInclusive <= fromExclusive) return [];
    const found = new Map();

    // 1. Schnapszahlen im Bereich
    let cur = fromExclusive;
    for (let i = 0; i < 15; i++) {
      const next = nextRepdigit(cur);
      if (next > toInclusive) break;
      found.set(next.toString(), { value: next, type: "SCHNAPSZAHL" });
      cur = next;
    }

    // 2. Zweierpotenzen im Bereich
    cur = fromExclusive;
    for (let i = 0; i < 15; i++) {
      const next = nextPowerOfTwo(cur);
      if (next > toInclusive) break;
      found.set(next.toString(), { value: next, type: "ZWEIERPOTENZ" });
      cur = next;
    }

    // 3. Große runde Marken im Bereich
    const span = toInclusive - fromExclusive;
    const step = span > 1000000n ? 1000000n : (span > 100000n ? 100000n : (span > 10000n ? 10000n : 1000n));
    let round = ((fromExclusive / step) + 1n) * step;
    for (let i = 0; i < 10 && round <= toInclusive; i++, round += step) {
      const type = detectPattern(round) || "RUNDER TAUSENDER";
      if (!found.has(round.toString())) {
        found.set(round.toString(), { value: round, type });
      }
    }

    // 4. Palindrome bei überschaubarer Abwesenheit
    if (span <= 20000n) {
      cur = fromExclusive;
      for (let i = 0; i < 8; i++) {
        const next = nextPalindrome(cur);
        if (next > toInclusive) break;
        if (!found.has(next.toString())) {
          found.set(next.toString(), { value: next, type: "PALINDROM" });
        }
        cur = next;
      }
    }

    const list = Array.from(found.values()).sort((a, b) => (a.value > b.value ? -1 : 1));
    return list.slice(0, maxEntries);
  }

  NC.radar = {
    detectPattern,
    computeNextPattern,
    findCrossedPatterns
  };
})(window.NeonChronos = window.NeonChronos || {});
