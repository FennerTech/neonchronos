/* ==========================================================================
   NEON CHRONOS – Welt 2 (Paket 3): Zahlen-Alchemie & Mathematik (#11–#20)
   100 % lokal, zweisprachig DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  // Erste 1.000 echte Nachkommastellen von Pi (100 % offline, verifiziert)
  const PI_DIGITS =
    "14159265358979323846264338327950288419716939937510" +
    "58209749445923078164062862089986280348253421170679" +
    "82148086513282306647093844609550582231725359408128" +
    "48111745028410270193852110555964462294895493038196" +
    "44288109756659334461284756482337867831652712019091" +
    "45648566923460348610454326648213393607260249141273" +
    "72458700660631558817488152092096282925409171536436" +
    "78925903600113305305488204665213841469519415116094" +
    "33057270365759591953092186117381932611793105118548" +
    "07446237996274956735188575272489122793818301194912" +
    "98336733624406566430860213949463952247371907021798" +
    "60943702770539217176293176752384674818467669405132" +
    "00056812714526356082778577134275778960917363717872" +
    "14684409012249534301465495853710507922796892589235" +
    "42019956112129021960864034418159813629774771309960" +
    "51870721134999999837297804995105973173281609631859" +
    "50244594553469083026425223082533446850352619311881" +
    "71010003137838752886587533208381420617177669147303" +
    "59825349042875546873115956286388235378759375195778" +
    "18577805321712268066130019278766111959092164201989";

  function factorizeInt(n) {
    if (n < 2) return [];
    const factors = [];
    let d = 2, rem = n;
    while (d * d <= rem && d <= 1000000) {
      let exp = 0;
      while (rem % d === 0) { rem = Math.floor(rem / d); exp++; }
      if (exp > 0) factors.push([d, exp]);
      d = d === 2 ? 3 : d + 2;
    }
    if (rem > 1) factors.push([rem, 1]);
    return factors;
  }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78",
      muted: cs.getPropertyValue("--muted").trim() || "#779487"
    };
  }

  // Braille-Punktmuster (Dots 1..6: [d1,d4,d2,d5,d3,d6] in 2x3 Grid)
  const BRAILLE_MAP = {
    "#": [0, 1, 0, 1, 1, 1], // Zahlzeichen ⠼
    "1": [1, 0, 0, 0, 0, 0],
    "2": [1, 0, 1, 0, 0, 0],
    "3": [1, 1, 0, 0, 0, 0],
    "4": [1, 1, 0, 1, 0, 0],
    "5": [1, 0, 0, 1, 0, 0],
    "6": [1, 1, 1, 0, 0, 0],
    "7": [1, 1, 1, 1, 0, 0],
    "8": [1, 0, 1, 1, 0, 0],
    "9": [0, 1, 1, 0, 0, 0],
    "0": [0, 1, 1, 1, 0, 0]
  };

  function toEgyptian(n) {
    if (n <= 0) return "𓄤 (0)";
    const syms = [
      [1000000, "𓁨"], [100000, "𓆐"], [10000, "𓂭"],
      [1000, "𓆼"], [100, "𓍢"], [10, "𓎆"], [1, "𓏺"]
    ];
    let rem = Math.min(9999999, Math.floor(n)), out = "";
    for (const [val, s] of syms) {
      const cnt = Math.floor(rem / val);
      if (cnt > 0) { out += s.repeat(cnt) + " "; rem -= cnt * val; }
    }
    return out.trim();
  }

  function toBabylonian60(n) {
    if (n <= 0) return "0";
    let rem = Math.floor(n);
    const digits = [];
    while (rem > 0) { digits.unshift(rem % 60); rem = Math.floor(rem / 60); }
    const cuneiform = (d) => {
      const tens = Math.floor(d / 10), ones = d % 10;
      return ("𒌋".repeat(tens) + "𒁹".repeat(ones)) || "·";
    };
    return digits.map(d => `${cuneiform(d)} (${d})`).join("  |  ");
  }

  function toGreek(n) {
    if (n <= 0 || n >= 1000000) return "– (1 – 999.999)";
    const ones = ["","α","β","γ","δ","ε","ϛ","ζ","η","θ"];
    const tens = ["","ι","κ","λ","μ","ν","ξ","ο","π","ϟ"];
    const hunds = ["","ρ","σ","τ","υ","φ","χ","ψ","ω","ϡ"];
    const thous = Math.floor(n / 1000);
    const rem = n % 1000;
    const h = Math.floor(rem / 100), t = Math.floor((rem % 100) / 10), o = rem % 10;
    let out = "";
    if (thous > 0) {
      const tm = Math.floor(thous / 100), tt = Math.floor((thous % 100) / 10), to = thous % 10;
      if (tm) out += "͵" + hunds[tm];
      if (tt) out += "͵" + tens[tt];
      if (to) out += "͵" + ones[to];
    }
    out += hunds[h] + tens[t] + ones[o] + "ʹ";
    return out;
  }

  // ====================
  // REGISTRIERUNG WELT 2 (#11–#20)
  // ====================
  NC.ext.registerWorld([
    // #11 LIVE-PRIMFAKTOR-ZERLEGER
    {
      id: "prime_factors",
      icon: "🔬",
      cat: "math",
      world: 2,
      name: { de: "Primfaktor-Zerleger", en: "Prime Factorizer" },
      desc: {
        de: "Zerlegt deine laufende Sekunde live in Primfaktoren inkl. Primzahl-Alarm & Tester.",
        en: "Factorizes your live second into prime factors every tick + custom number tester."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE PRIME FACTORIZATION" : "LIVE-PRIMFAKTOR-ZERLEGER"}</div>
            <span class="radar-badge" id="pf-badge">–</span>
          </div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker" id="pf-num">0</div>
            <div class="yc-big" id="pf-expr" style="font-size:clamp(18px,3vw,30px);word-break:break-word">–</div>
          </div>
          <div class="stats-grid" style="margin-bottom:10px">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "DIVISORS" : "TEILER-ANZAHL"}</div><div class="stat-value" id="pf-divs">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "LARGEST PRIME" : "GRÖSSTER PRIMFAKTOR"}</div><div class="stat-value" id="pf-max">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "PRIME FACTORS" : "PRIMFAKTOREN"}</div><div class="stat-value" id="pf-cnt">–</div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "TEST ANY NUMBER" : "WUNSCHZAHL ZERLEGEN"}</div>
            <div class="oracle-row">
              <input type="text" id="pf-in" class="field-input" inputmode="numeric" placeholder="${isEn ? "e.g. 2026 or 123456" : "z. B. 2026 oder 123456"}">
              <span class="radar-badge" id="pf-test-out">–</span>
            </div>
          </div>
        `;
        root.querySelector("#pf-in").addEventListener("input", (e) => {
          const v = Number(e.target.value.replace(/[.,\s_]/g, ""));
          const out = root.querySelector("#pf-test-out");
          if (!Number.isFinite(v) || v < 2 || v > 1e12) { out.textContent = "–"; return; }
          const fs = factorizeInt(Math.floor(v));
          out.textContent = fs.map(([p, ex]) => ex > 1 ? `${ctx.fmtNum(p)}^${ex}` : ctx.fmtNum(p)).join(" × ");
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const n = Number(NC.state.count > 1000000000000n ? 0n : NC.state.count);
        const exprEl = root.querySelector("#pf-expr");
        if (!exprEl) return;
        root.querySelector("#pf-num").textContent = `${ctx.fmtNum(NC.state.count)} =`;
        if (n < 2) {
          exprEl.textContent = String(n);
          return;
        }
        const fs = factorizeInt(n);
        const isPrime = fs.length === 1 && fs[0][1] === 1;
        const badge = root.querySelector("#pf-badge");
        badge.textContent = isPrime ? (isEn ? "★ PRIME!" : "★ PRIMZAHL!") : (isEn ? "COMPOSITE" : "ZUSAMMENGESETZT");
        badge.classList.toggle("hit", isPrime);
        exprEl.textContent = fs.map(([p, ex]) => ex > 1 ? `${ctx.fmtNum(p)}^${ex}` : ctx.fmtNum(p)).join(" × ");
        const divs = fs.reduce((acc, [, ex]) => acc * (ex + 1), 1);
        root.querySelector("#pf-divs").textContent = ctx.fmtNum(divs);
        root.querySelector("#pf-max").textContent = ctx.fmtNum(fs[fs.length - 1][0]);
        root.querySelector("#pf-cnt").textContent = String(fs.reduce((a, [, ex]) => a + ex, 0));
      }
    },

    // #12 COLLATZ-3n+1-FLUGBAHN
    {
      id: "collatz_journey",
      icon: "📈",
      cat: "math",
      world: 2,
      name: { de: "Collatz 3n+1-Reise", en: "Collatz 3n+1 Orbit" },
      desc: {
        de: "Visualisiert live für deine aktuelle Sekunde die berühmte Hagelstein-Flugbahn bis 1.",
        en: "Visualizes the famous hailstone 3n+1 trajectory down to 1 for your live second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "COLLATZ 3n+1 HAILSTONE TRAJECTORY" : "COLLATZ 3n+1 · HAGELSTEIN-FLUGBAHN"}</div>
            <span class="radar-badge" id="col-steps">0</span>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:10px">
            <canvas id="col-cv" width="720" height="190" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="stats-grid">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "START VALUE" : "STARTWERT"}</div><div class="stat-value" id="col-start">0</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "STEPS TO 1" : "SCHRITTE BIS 1"}</div><div class="stat-value" id="col-len">0</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "PEAK ALTITUDE" : "GIPFELWERT"}</div><div class="stat-value" id="col-peak" style="font-size:15px">0</div></div>
          </div>
        `;
      },
      update(root, ctx) {
        const cv = root.querySelector("#col-cv");
        if (!cv) return;
        let cur = NC.state.count > 0n ? NC.state.count : 1n;
        const seq = [cur];
        let peak = cur;
        let guard = 0;
        while (cur > 1n && guard < 450) {
          cur = (cur % 2n === 0n) ? (cur / 2n) : (cur * 3n + 1n);
          if (cur > peak) peak = cur;
          seq.push(cur);
          guard++;
        }

        const c = cv.getContext("2d");
        const W = cv.width, H = cv.height;
        const pal = getPalette();
        c.fillStyle = "rgba(4, 10, 9, 0.94)";
        c.fillRect(0, 0, W, H);

        const logPeak = Math.log10(Number(peak > 1000000000000000n ? 1000000000000000n : peak) + 1) || 1;
        c.strokeStyle = pal.green;
        c.lineWidth = 2;
        c.beginPath();
        seq.forEach((v, i) => {
          const x = 14 + (i / Math.max(1, seq.length - 1)) * (W - 28);
          const lv = Math.log10(Number(v > 1000000000000000n ? 1000000000000000n : v) + 1);
          const y = H - 14 - (lv / logPeak) * (H - 28);
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        c.stroke();

        const isEn = ctx.lang() === "en";
        root.querySelector("#col-steps").textContent = `${seq.length - 1} ${isEn ? "steps" : "Schritte"}`;
        root.querySelector("#col-start").textContent = ctx.fmtNum(NC.state.count);
        root.querySelector("#col-len").textContent = String(seq.length - 1);
        root.querySelector("#col-peak").textContent = ctx.fmtNum(peak);
      }
    },

    // #13 PI-POSITION-FINDER
    {
      id: "pi_finder",
      icon: "π",
      cat: "math",
      world: 2,
      name: { de: "Pi-Position-Finder", en: "Pi Position Finder" },
      desc: {
        de: "Sucht live in den ersten 1.000 Nachkommastellen von π nach den Endziffern deines Zählers.",
        en: "Searches the first 1,000 decimals of π live for your counter's digits or any custom number."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PI (π) DECIMAL POSITION FINDER" : "PI (π) NACHKOMMASTELLEN-SUCHER"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker" id="pi-live-k">π = 3,14159…</div>
            <div class="yc-big" id="pi-live-res" style="font-size:clamp(16px,2.5vw,24px)">–</div>
            <div class="mod-card-desc" id="pi-snippet" style="margin-top:8px;font-family:Consolas,monospace;letter-spacing:1.5px;color:var(--cyan)"></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "SEARCH ANY DIGIT SEQUENCE IN π (FIRST 1,000 DECIMALS)" : "WUNSCHZAHL IN π SUCHEN (ERSTE 1.000 STELLEN)"}</div>
            <div class="oracle-row">
              <input type="text" id="pi-in" class="field-input" inputmode="numeric" placeholder="${isEn ? "e.g. 2809 or 1973" : "z. B. 2809 oder 1973"}">
              <span class="radar-badge" id="pi-custom-out">–</span>
            </div>
          </div>
        `;
        root.querySelector("#pi-in").addEventListener("input", (e) => {
          const q = e.target.value.replace(/\D/g, "");
          const out = root.querySelector("#pi-custom-out");
          if (!q) { out.textContent = "–"; return; }
          const idx = PI_DIGITS.indexOf(q);
          out.textContent = idx >= 0
            ? (isEn ? `Decimal #${idx + 1}` : `Stelle #${idx + 1}`)
            : (isEn ? "Not in first 1,000" : "Nicht in ersten 1.000");
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const s = NC.state.count.toString();
        const probe = s.length >= 3 ? s.slice(-3) : s;
        const idx = PI_DIGITS.indexOf(probe);
        const resEl = root.querySelector("#pi-live-res");
        if (!resEl) return;
        root.querySelector("#pi-live-k").textContent = isEn
          ? `LAST DIGITS "${probe}" OF ${ctx.fmtNum(NC.state.count)}`
          : `ENDZIFFERN „${probe}“ VON ${ctx.fmtNum(NC.state.count)}`;
        if (idx >= 0) {
          resEl.textContent = isEn
            ? `Found at decimal place #${idx + 1} of π!`
            : `Gefunden an Nachkommastelle #${idx + 1} von π!`;
          const before = PI_DIGITS.slice(Math.max(0, idx - 10), idx);
          const after = PI_DIGITS.slice(idx + probe.length, idx + probe.length + 10);
          root.querySelector("#pi-snippet").textContent = `…${before} [ ${probe} ] ${after}…`;
        } else {
          resEl.textContent = isEn ? "Beyond first 1,000 decimals of π" : "Hinter den ersten 1.000 Stellen von π";
          root.querySelector("#pi-snippet").textContent = "3.14159265358979323846…";
        }
      }
    },

    // #14 FIBONACCI- & GOLDENER-SCHNITT-SCANNER
    {
      id: "fib_golden",
      icon: "🐚",
      cat: "math",
      world: 2,
      name: { de: "Fibonacci & Goldener Schnitt", en: "Fibonacci & Golden Ratio" },
      desc: {
        de: "Abstand zur nächsten Fibonacci-Zahl, Zeckendorf-Zerlegung & Goldener-Schnitt-Faktor φ.",
        en: "Countdown to the next Fibonacci number, Zeckendorf sum & Golden Ratio φ."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "FIBONACCI & GOLDEN RATIO (φ = 1.61803…)" : "FIBONACCI- & GOLDENER-SCHNITT-SCANNER (φ)"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight">
              <div class="yc-kicker">${isEn ? "NEXT FIBONACCI NUMBER" : "NÄCHSTE FIBONACCI-ZAHL"}</div>
              <div class="yc-big" id="fib-next">0</div>
              <div class="mod-card-desc" id="fib-rem" style="margin-top:4px"></div>
            </div>
            <div class="yc-card">
              <div class="yc-kicker">${isEn ? "RATIO TO PREVIOUS FIB" : "VERHÄLTNIS ZUR VORHERIGEN FIB"}</div>
              <div class="yc-big" id="fib-ratio">1.0000</div>
              <div class="mod-card-desc" style="margin-top:4px">φ ≈ 1.6180339887</div>
            </div>
          </div>
          <div class="yc-progress-box" style="margin-bottom:10px">
            <div class="tb-head"><span class="tb-name" id="fib-span">–</span><span class="tb-pct" id="fib-pct">0 %</span></div>
            <div class="progress-track"><div class="progress-fill" id="fib-bar"></div></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "ZECKENDORF SUM (UNIQUE FIBONACCI DECOMPOSITION)" : "ZECKENDORF-ZERLEGUNG (EINDEUTIGE FIBONACCI-SUMME)"}</div>
            <div class="oracle-result" id="fib-zeck" style="min-height:auto">–</div>
          </div>
        `;
      },
      update(root, ctx) {
        const nextEl = root.querySelector("#fib-next");
        if (!nextEl) return;
        const n = NC.state.count;
        const fibs = [1n, 2n];
        while (fibs[fibs.length - 1] <= n) {
          fibs.push(fibs[fibs.length - 1] + fibs[fibs.length - 2]);
        }
        const nextF = fibs[fibs.length - 1];
        const prevF = fibs[fibs.length - 2];
        const span = nextF - prevF;
        const pct = span > 0n ? Number(((n - prevF) * 10000n) / span) / 100 : 100;

        // Zeckendorf-Zerlegung
        let rem = n;
        const parts = [];
        for (let i = fibs.length - 1; i >= 0 && rem > 0n; i--) {
          if (fibs[i] <= rem) { parts.push(ctx.fmtNum(fibs[i])); rem -= fibs[i]; }
        }

        nextEl.textContent = ctx.fmtNum(nextF);
        root.querySelector("#fib-rem").textContent = `${ctx.lang() === "en" ? "in" : "in"} ${ctx.fmtDur(nextF - n)}`;
        const ratio = prevF > 0n ? Number((n * 10000n) / prevF) / 10000 : 0;
        root.querySelector("#fib-ratio").textContent = ratio.toFixed(4);
        root.querySelector("#fib-span").textContent = `${ctx.fmtNum(prevF)} → ${ctx.fmtNum(nextF)}`;
        root.querySelector("#fib-pct").textContent = pct.toFixed(1) + " %";
        root.querySelector("#fib-bar").style.width = Math.max(0, Math.min(100, pct)) + "%";
        root.querySelector("#fib-zeck").textContent = parts.length ? parts.join(" + ") : "0";
      }
    },

    // #15 ANIMIERTER ABAKUS / SOROBAN
    {
      id: "soroban_abacus",
      icon: "🧮",
      cat: "math",
      world: 2,
      name: { de: "Live-Abakus (Soroban)", en: "Live Soroban Abacus" },
      desc: {
        de: "Japanischer Rechenschieber, dessen leuchtende Neon-Perlen jede Sekunde um +1 weiterschnappen.",
        en: "Japanese Soroban abacus whose glowing neon beads snap forward by +1 every second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "ANIMATED JAPANESE SOROBAN ABACUS" : "ANIMIERTER JAPANISCHER ABAKUS (SOROBAN)"}</div>
            <span class="radar-badge" id="ab-val">0</span>
          </div>
          <div class="soroban-board" id="ab-board"></div>
        `;
      },
      update(root, ctx) {
        const board = root.querySelector("#ab-board");
        if (!board) return;
        const s = NC.state.count.toString().slice(-8).padStart(8, "0");
        root.querySelector("#ab-val").textContent = ctx.fmtNum(NC.state.count);
        board.textContent = "";
        for (let i = 0; i < s.length; i++) {
          const d = Number(s[i]);
          const hasFive = d >= 5;
          const ones = d % 5;
          const col = document.createElement("div");
          col.className = "soroban-col";
          col.innerHTML = `
            <div class="soroban-heaven">
              <div class="s-bead ${hasFive ? "active" : ""}"></div>
            </div>
            <div class="soroban-beam"></div>
            <div class="soroban-earth">
              ${[0, 1, 2, 3].map(idx => `<div class="s-bead ${idx < ones ? "active" : ""}"></div>`).join("")}
            </div>
            <div class="soroban-digit">${d}</div>
          `;
          board.appendChild(col);
        }
      }
    },

    // #16 BRAILLE-PUNKTSCHRIFT-ZÄHLER
    {
      id: "braille_counter",
      icon: "⠿",
      cat: "math",
      world: 2,
      name: { de: "Braille-Zähler", en: "Braille Counter" },
      desc: {
        de: "Stellt deine laufende Sekundenzahl live in internationaler 6-Punkt-Blindenschrift dar.",
        en: "Displays your live second counter in international 6-dot Braille cells."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE 6-DOT BRAILLE COUNTER" : "BRAILLE-PUNKTSCHRIFT-ZÄHLER (6-PUNKT)"}</div>
            <span class="radar-badge" id="br-num">0</span>
          </div>
          <div class="braille-row" id="br-cells"></div>
          <div class="stat-sub" style="margin-top:10px;text-align:center">${isEn ? "Starts with the international Braille number sign (⠼) followed by each digit." : "Beginnt mit dem internationalen Braille-Zahlzeichen (⠼), gefolgt von jeder Ziffer."}</div>
        `;
      },
      update(root, ctx) {
        const host = root.querySelector("#br-cells");
        if (!host) return;
        const chars = ["#", ...NC.state.count.toString().split("")];
        root.querySelector("#br-num").textContent = ctx.fmtNum(NC.state.count);
        host.textContent = "";
        for (const ch of chars) {
          const pat = BRAILLE_MAP[ch] || [0,0,0,0,0,0];
          const wrap = document.createElement("div");
          wrap.className = "braille-cell-wrap";
          const grid = document.createElement("div");
          grid.className = "braille-cell";
          pat.forEach(on => {
            const dot = document.createElement("span");
            dot.className = "braille-dot" + (on ? " on" : "");
            grid.appendChild(dot);
          });
          const lbl = document.createElement("div");
          lbl.className = "soroban-digit";
          lbl.textContent = ch;
          wrap.append(grid, lbl);
          host.appendChild(wrap);
        }
      }
    },

    // #17 ZAHLEN-BASEN-LABOR (BASIS 2–36)
    {
      id: "bases_lab",
      icon: "🔢",
      cat: "math",
      world: 2,
      name: { de: "Zahlen-Basen (2–36)", en: "Number Bases (2–36)" },
      desc: {
        de: "Zeigt deine Sekunde in Basis 3, 5, 7, 12 (Duodezimal), 20, 36 + frei wählbare Basis.",
        en: "Shows your second in base 3, 5, 7, 12 (duodecimal), 20, 36 + custom base slider."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "MULTI-BASE CONVERTER (BASE 2 TO 36)" : "ZAHLEN-BASEN-LABOR (BASIS 2 BIS 36)"}</div></div>
          <div class="numlab-grid" id="bl-grid" style="margin-bottom:10px"></div>
          <div class="oracle-box">
            <div class="oracle-label" id="bl-slider-lbl">${isEn ? "CUSTOM BASE: 12" : "FREIE BASIS: 12"}</div>
            <input type="range" id="bl-slider" class="volume-slider" min="2" max="36" value="12" style="width:100%">
            <div class="numlab-val" id="bl-custom" style="margin-top:6px">0</div>
          </div>
        `;
        root.querySelector("#bl-slider").addEventListener("input", () => this.update(root, ctx));
      },
      update(root, ctx) {
        const grid = root.querySelector("#bl-grid");
        if (!grid) return;
        const isEn = ctx.lang() === "en";
        const n = NC.state.count;
        const bases = [
          [3, isEn ? "BASE 3 (TERNARY)" : "BASIS 3 (TERNÄR)"],
          [5, isEn ? "BASE 5 (QUINARY)" : "BASIS 5 (QUINÄR)"],
          [7, isEn ? "BASE 7 (SEPTENARY)" : "BASIS 7 (SEPTENÄR)"],
          [12, isEn ? "BASE 12 (DUODECIMAL)" : "BASIS 12 (DUODEZIMAL)"],
          [20, isEn ? "BASE 20 (VIGESIMAL)" : "BASIS 20 (VIGESIMAL)"],
          [36, isEn ? "BASE 36 (ALPHANUMERIC)" : "BASIS 36 (ALPHANUMERISCH)"]
        ];
        grid.textContent = "";
        for (const [b, name] of bases) {
          const card = document.createElement("div");
          card.className = "numlab-card";
          card.innerHTML = `<div class="numlab-kicker">${name}</div><div class="numlab-val">${n.toString(b).toUpperCase()}</div>`;
          grid.appendChild(card);
        }
        const cb = Number(root.querySelector("#bl-slider").value) || 12;
        root.querySelector("#bl-slider-lbl").textContent = `${isEn ? "CUSTOM BASE" : "FREIE BASIS"}: ${cb}`;
        root.querySelector("#bl-custom").textContent = n.toString(cb).toUpperCase();
      }
    },

    // #18 QUERSUMMEN- & ZIFFERN-KOMPASS
    {
      id: "digit_compass",
      icon: "🧭",
      cat: "math",
      world: 2,
      name: { de: "Quersummen-Kompass", en: "Digit Compass" },
      desc: {
        de: "Iterierte Quersumme (1–9), Spiegelzahl, Gerade/Ungerade & Ziffernhäufigkeits-Balken.",
        en: "Digital root (1–9), mirrored number, even/odd ratio & live digit frequency bars."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DIGIT SUM & FREQUENCY COMPASS" : "QUERSUMMEN- & ZIFFERN-KOMPASS"}</div></div>
          <div class="stats-grid" style="margin-bottom:10px">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "DIGIT SUM" : "QUERSUMME"}</div><div class="stat-value" id="dc2-sum">0</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "DIGITAL ROOT (1–9)" : "ITERIERTE QUERSUMME"}</div><div class="stat-value" id="dc2-root">0</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "MIRRORED" : "SPIEGELZAHL"}</div><div class="stat-value" id="dc2-rev" style="font-size:16px">0</div></div>
          </div>
          <div class="chart-box">
            <div class="yc-kicker">${isEn ? "DIGIT FREQUENCY (0–9) IN CURRENT COUNTER" : "ZIFFERNHÄUFIGKEIT (0–9) IM AKTUELLEN ZÄHLER"}</div>
            <div class="mini-bars" id="dc2-bars"></div>
          </div>
        `;
      },
      update(root) {
        const s = NC.state.count.toString();
        const bars = root.querySelector("#dc2-bars");
        if (!bars) return;
        const counts = new Array(10).fill(0);
        let sum = 0;
        for (const ch of s) { const d = Number(ch); counts[d]++; sum += d; }
        let dr = sum;
        while (dr >= 10) dr = String(dr).split("").reduce((a, b) => a + Number(b), 0);

        root.querySelector("#dc2-sum").textContent = String(sum);
        root.querySelector("#dc2-root").textContent = String(dr);
        root.querySelector("#dc2-rev").textContent = s.split("").reverse().join("");

        const max = Math.max(1, ...counts);
        bars.textContent = "";
        counts.forEach((v, d) => {
          const col = document.createElement("div");
          col.className = "mini-bar-col";
          col.innerHTML = `<div class="mini-bar-fill" style="height:${v ? Math.max(10, Math.round((v / max) * 62)) : 3}px;opacity:${v ? 1 : 0.2}"></div><div class="mini-bar-lbl">${d}</div>`;
          bars.appendChild(col);
        });
      }
    },

    // #19 ANTIKE ZAHLENSYSTEME
    {
      id: "ancient_numerals",
      icon: "🏺",
      cat: "math",
      world: 2,
      name: { de: "Antike Zahlensysteme", en: "Ancient Numerals" },
      desc: {
        de: "Deine laufende Sekunde in ägyptischen Hieroglyphen, babylonischer Keilschrift & Altgriechisch.",
        en: "Your live second in Egyptian hieroglyphs, Babylonian base-60 cuneiform & Ancient Greek."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ANCIENT NUMERAL SYSTEMS LIVE" : "ANTIKE ZAHLENSYSTEME LIVE"}</div></div>
          <div class="numlab-grid">
            <div class="numlab-card wide">
              <div class="numlab-kicker">${isEn ? "EGYPTIAN HIEROGLYPHS" : "ÄGYPTISCHE HIEROGLYPHEN"}</div>
              <div class="numlab-val" id="an-egypt" style="font-size:22px">–</div>
            </div>
            <div class="numlab-card wide">
              <div class="numlab-kicker">${isEn ? "BABYLONIAN BASE-60 CUNEIFORM" : "BABYLONISCHE KEILSCHRIFT (BASIS 60)"}</div>
              <div class="numlab-val" id="an-baby">–</div>
            </div>
            <div class="numlab-card wide">
              <div class="numlab-kicker">${isEn ? "IONIC ANCIENT GREEK" : "IONISCH-GRIECHISCHE ZAHLEN"}</div>
              <div class="numlab-val" id="an-greek" style="font-size:20px">–</div>
            </div>
          </div>
        `;
      },
      update(root) {
        const eg = root.querySelector("#an-egypt");
        if (!eg) return;
        const n = Number(NC.state.count > 9999999n ? 9999999n : NC.state.count);
        eg.textContent = toEgyptian(n);
        root.querySelector("#an-baby").textContent = toBabylonian60(n);
        root.querySelector("#an-greek").textContent = toGreek(n);
      }
    },

    // #20 BENFORD- & MUSTER-STATISTIK
    {
      id: "benford_stats",
      icon: "📉",
      cat: "math",
      world: 2,
      name: { de: "Benford-Analyse", en: "Benford's Law Stats" },
      desc: {
        de: "Vergleicht die Anfangsziffern deiner Muster, Kapseln & Logbücher mit dem Benford-Gesetz.",
        en: "Compares leading digits of your captured patterns, capsules & logs against Benford's Law."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "BENFORD'S LAW LEADING-DIGIT ANALYSIS" : "BENFORD-GESETZ · ANFANGSZIFFERN-ANALYSE"}</div>
            <span class="radar-badge" id="bf-total">0</span>
          </div>
          <div class="analytics-grid">
            <div class="chart-box">
              <div class="yc-kicker">${isEn ? "YOUR CHRONOS DATA (1–9)" : "DEINE CHRONOS-DATEN (1–9)"}</div>
              <div class="mini-bars" id="bf-yours"></div>
            </div>
            <div class="chart-box">
              <div class="yc-kicker">${isEn ? "THEORETICAL BENFORD CURVE" : "THEORETISCHE BENFORD-KURVE"}</div>
              <div class="mini-bars" id="bf-theo"></div>
            </div>
          </div>
        `;
      },
      update(root, ctx) {
        const yoursEl = root.querySelector("#bf-yours");
        const theoEl = root.querySelector("#bf-theo");
        if (!yoursEl || !theoEl) return;

        const counts = new Array(9).fill(0);
        const samples = [
          NC.state.count.toString(),
          ...(NC.state.meta.patternLog || []).map(p => p.valueStr),
          ...(NC.state.meta.snapshots || []).map(s => s.countStr),
          ...(NC.state.meta.journal || []).map(j => j.countStr),
          ...(NC.state.meta.customGoals || []).map(g => g.targetCountStr)
        ];
        let total = 0;
        for (const str of samples) {
          const d = Number(String(str || "").replace(/^0+/, "")[0]);
          if (d >= 1 && d <= 9) { counts[d - 1]++; total++; }
        }
        root.querySelector("#bf-total").textContent = `${total} ${ctx.lang() === "en" ? "samples" : "Werte"}`;

        const maxY = Math.max(1, ...counts);
        yoursEl.textContent = "";
        counts.forEach((v, i) => {
          const col = document.createElement("div");
          col.className = "mini-bar-col";
          const pct = total ? ((v / total) * 100).toFixed(0) : "0";
          col.innerHTML = `<div class="mini-bar-fill" style="height:${v ? Math.max(8, Math.round((v / maxY) * 62)) : 3}px" title="${i + 1}: ${v} (${pct}%)"></div><div class="mini-bar-lbl">${i + 1}</div>`;
          yoursEl.appendChild(col);
        });

        const benford = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
        theoEl.textContent = "";
        benford.forEach((b, i) => {
          const col = document.createElement("div");
          col.className = "mini-bar-col";
          col.innerHTML = `<div class="mini-bar-fill" style="height:${Math.round((b / 30.1) * 62)}px;background:linear-gradient(180deg,var(--gold),var(--cyan))" title="${i + 1}: ${b}%"></div><div class="mini-bar-lbl">${i + 1}</div>`;
          theoEl.appendChild(col);
        });
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
