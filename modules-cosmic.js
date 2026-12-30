/* ==========================================================================
   NEON CHRONOS – 9 außergewöhnliche Kosmos-, Klang- & Kreativ-Features
   (#1 Organismus, #2 Planeten & Relativität, #3 Sekunden-Melodie,
    #5 Geheim-Terminal, #6 Sekunden-Zeitreise, #7 Bordcomputer-Stimme,
    #8 Generativer Fingerabdruck, #9 Orbit-Station, #10 Zeitraffer-Kino)
   100 % Web Audio Synthese & Canvas – KEINE externen Audio-Dateien!
   ========================================================================== */
(function (NC) {
  "use strict";

  const { ORBIT_UPGRADES, THEMES, MILESTONES, RANKS } = NC.config;
  const { formatNumber, formatDurationCompact, formatDateTime, numberToWords } = NC.formatters;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function lang() {
    return NC.i18n ? NC.i18n.getLang() : "de";
  }

  function loc() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  function getThemePalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--bg").trim() || "#050b0a",
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78",
      words: cs.getPropertyValue("--words").trim() || "#b1f8d4"
    };
  }

  // ====================
  // #1 CHRONOS-ORGANISMUS (FRAKTAL-BAUM / BIOTOP)
  // ====================
  let orgRaf = null;
  let orgReplayStart = 0;
  let orgReplaying = false;

  function getOrganismGrowth(secNum) {
    return Math.min(9.5, Math.log10(Math.max(1, secNum) + 1));
  }

  function drawOrganismFrame(ts) {
    const canvas = document.getElementById("org-canvas");
    if (!canvas) { orgRaf = null; return; }
    const isVisible = NC.state.meta.extrasOpen && NC.state.activeTabId === "organism" && !document.hidden;
    if (!isVisible) { orgRaf = null; return; }

    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const pal = getThemePalette();

    const realSec = Number(NC.state.count > 10000000000n ? 10000000000n : NC.state.count);
    const targetG = getOrganismGrowth(realSec);
    let g = targetG;
    if (orgReplaying) {
      const p = Math.min(1, (performance.now() - orgReplayStart) / 4200);
      g = Math.max(0.25, targetG * p);
      if (p >= 1) {
        orgReplaying = false;
        const btn = document.getElementById("org-replay-btn");
        if (btn) btn.textContent = tr("org_replay_btn");
      }
    }

    ctx.fillStyle = "rgba(4, 10, 9, 0.92)";
    ctx.fillRect(0, 0, W, H);

    // Subtiles Bodenleuchten
    const glow = ctx.createRadialGradient(W / 2, H - 10, 8, W / 2, H - 10, 180);
    glow.addColorStop(0, "rgba(99, 255, 174, 0.22)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const maxDepth = Math.max(2, Math.min(8, Math.floor(2 + g * 0.72)));
    const baseLen = Math.min(76, 26 + g * 6.4);
    const sway = Math.sin((ts || 0) * 0.0012) * 0.035;
    let branches = 0;
    let blooms = 0;

    function drawBranch(x, y, len, angle, depth) {
      if (depth <= 0 || len < 4) return;
      branches++;
      const x2 = x + Math.cos(angle) * len;
      const y2 = y + Math.sin(angle) * len;

      ctx.strokeStyle = depth <= 2 ? pal.cyan : pal.green;
      ctx.globalAlpha = Math.min(1, 0.35 + depth * 0.11);
      ctx.lineWidth = Math.max(1, depth * 0.85);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      if (depth === 1) {
        blooms++;
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = (branches % 3 === 0) ? pal.gold : pal.cyan;
        ctx.beginPath();
        ctx.arc(x2, y2, 2.3 + (g > 5 ? 1 : 0), 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      const spread = 0.34 + ((depth * 17) % 7) * 0.022;
      const ratio = 0.73;
      drawBranch(x2, y2, len * ratio, angle - spread + sway, depth - 1);
      drawBranch(x2, y2, len * ratio, angle + spread + sway, depth - 1);
      if (g >= 4.2 && depth === maxDepth - 1) {
        drawBranch(x2, y2, len * 0.62, angle + sway * 1.4, depth - 2);
      }
    }

    drawBranch(W / 2, H - 18, baseLen, -Math.PI / 2, maxDepth);
    ctx.globalAlpha = 1;

    const stageIdx = Math.min(5, Math.floor(g / 1.45));
    const stEl = document.getElementById("org-stage");
    const mtEl = document.getElementById("org-meta");
    if (stEl) stEl.textContent = `${tr("org_stage_lbl")}: ${tr("org_stage_" + stageIdx)}`;
    if (mtEl) mtEl.textContent = tr("org_meta", { depth: maxDepth, branches, blooms });

    orgRaf = requestAnimationFrame(drawOrganismFrame);
  }

  function syncOrganismLoop() {
    const shouldRun = NC.state.meta.extrasOpen && NC.state.activeTabId === "organism" && !document.hidden;
    if (shouldRun && !orgRaf) orgRaf = requestAnimationFrame(drawOrganismFrame);
    else if (!shouldRun && orgRaf) { cancelAnimationFrame(orgRaf); orgRaf = null; }
  }

  // ====================
  // #2 PLANETEN- & RELATIVITÄTS-UHR
  // ====================
  function updatePlanets() {
    const marsEl = document.getElementById("pl-mars");
    if (!marsEl) return;

    const sec = Number(NC.state.count);
    const fmt = (v, digits = 3) => v.toLocaleString(loc(), {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });

    marsEl.textContent = fmt(sec / 88775.244, 3);
    document.getElementById("pl-venus").textContent = fmt(sec / 10087200, 5);
    document.getElementById("pl-iss").textContent = fmt(sec / 5574, 2);
    document.getElementById("pl-jupiter").textContent = fmt(sec / 35730, 3);
    document.getElementById("pl-moon").textContent = fmt(sec / 2551442.89, 4);
    document.getElementById("pl-mercury").textContent = fmt(sec / 7600530, 5);

    // Einstein GPS-Zeitdilatation: ~38,6 µs pro Tag = 0,44675926 ns pro Sekunde
    const ns = sec * 0.44675926;
    let relText;
    if (ns >= 1e9) relText = `−${fmt(ns / 1e9, 4)} s`;
    else if (ns >= 1e6) relText = `−${fmt(ns / 1e6, 3)} ms`;
    else if (ns >= 1e3) relText = `−${fmt(ns / 1e3, 2)} µs`;
    else relText = `−${fmt(ns, 1)} ns`;
    document.getElementById("pl-rel-net").textContent = relText;
  }

  // ====================
  // #3 SEKUNDEN-MELODIE / SONIFIKATION
  // ====================
  const NOTE_LABELS = {
    pentatonic: ["C4", "D4", "E4", "G4", "A4", "C5", "D5", "E5", "G5", "A5"],
    minor:      ["A3", "B3", "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"],
    cyber:      ["G3", "Bb3", "C4", "D4", "F4", "G4", "Bb4", "C5", "D5", "F5"]
  };

  function flashMelodyKey(digit) {
    const key = document.querySelector(`.mel-key[data-digit="${digit}"]`);
    if (!key) return;
    key.classList.add("lit");
    setTimeout(() => key.classList.remove("lit"), 240);
  }

  function renderMelodyUI() {
    const keysWrap = document.getElementById("mel-keys");
    if (!keysWrap) return;

    const scale = NC.state.meta.melodyScale || "pentatonic";
    const labels = NOTE_LABELS[scale] || NOTE_LABELS.pentatonic;
    keysWrap.textContent = "";

    for (let d = 0; d <= 9; d++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mel-key";
      btn.dataset.digit = String(d);
      const numSpan = document.createElement("strong");
      numSpan.textContent = String(d);
      const noteSpan = document.createElement("span");
      noteSpan.textContent = labels[d];
      btn.append(numSpan, noteSpan);
      btn.addEventListener("click", () => {
        if (NC.audio) {
          NC.audio.ensureAudioContext();
          NC.audio.playDigitNote(d, scale, Math.max(50, NC.state.meta.volume));
        }
        flashMelodyKey(d);
      });
      keysWrap.appendChild(btn);
    }

    const autoBtn = document.getElementById("mel-auto-btn");
    if (autoBtn) {
      autoBtn.textContent = NC.state.meta.melodyAutoTick ? tr("mel_auto_on") : tr("mel_auto_off");
      autoBtn.classList.toggle("active", Boolean(NC.state.meta.melodyAutoTick));
    }

    document.querySelectorAll(".mel-scale-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.scale === scale);
    });

    const nowEl = document.getElementById("mel-now");
    if (nowEl) nowEl.textContent = formatNumber(NC.state.count);
  }

  function onMelodyLiveTick(isPatternHit) {
    const nowEl = document.getElementById("mel-now");
    if (nowEl) nowEl.textContent = formatNumber(NC.state.count);
    if (!NC.state.meta.melodyAutoTick || !NC.audio) return;
    const str = NC.state.count.toString();
    const lastDigit = Number(str[str.length - 1]) || 0;
    const scale = NC.state.meta.melodyScale || "pentatonic";
    NC.audio.playDigitNote(lastDigit, scale, NC.state.meta.volume, 0, Boolean(isPatternHit));
    flashMelodyKey(lastDigit);
  }

  // ====================
  // #5 GEHEIM-TERMINAL / KOMMANDOZEILE
  // ====================
  const QUOTES_DE = [
    "Zeit ist die Währung, die niemand drucken kann.",
    "Wer die Sekunden ehrt, beherrscht die Jahre.",
    "Im Vakuum des Alls tickt jede Uhr in ihrer eigenen Gegenwart.",
    "Ein Moment vergeht – eine Erinnerung bleibt im Speicher."
  ];
  const QUOTES_EN = [
    "Time is the only currency nobody can print.",
    "Honor the seconds, and the years take care of themselves.",
    "In deep space, every clock ticks in its own private present.",
    "A moment passes – a captured memory stays forever."
  ];

  function termPrint(line, cls = "") {
    const out = document.getElementById("term-output");
    if (!out) return;
    const div = document.createElement("div");
    div.className = "term-line" + (cls ? " " + cls : "");
    div.textContent = line;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function safeMathEval(expr) {
    const clean = expr.replace(/,/g, ".").trim();
    if (!clean || !/^[0-9+\-*/().%\s]+$/.test(clean) || clean.length > 80) return null;
    try {
      const val = Function('"use strict"; return (' + clean + ');')();
      return (typeof val === "number" && Number.isFinite(val)) ? val : null;
    } catch {
      return null;
    }
  }

  function redeemTerminalSecret(code, reward = 5) {
    const secrets = NC.state.meta.terminalSecrets || (NC.state.meta.terminalSecrets = {});
    if (secrets[code]) {
      termPrint(tr("term_secret_dup"), "term-cyan");
      return;
    }
    secrets[code] = Date.now();
    NC.state.meta.challenges.stars = (NC.state.meta.challenges.stars || 0) + reward;
    NC.features.unlockAchievement("terminal_hacker");
    if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 40 });
    if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
    NC.storage.save();
    if (NC.ui) NC.ui.renderAchievements();
    if (NC.plus) NC.plus.renderShop();
    termPrint(tr("term_secret_found", { stars: reward }), "term-gold");
  }

  function runTerminalCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    termPrint(`> ${input}`, "term-cmd");

    const parts = input.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");

    if (cmd === "help" || cmd === "?") {
      termPrint(tr("term_help"), "term-cyan");
    } else if (cmd === "clear" || cmd === "cls") {
      const out = document.getElementById("term-output");
      if (out) out.textContent = "";
    } else if (cmd === "status") {
      const rank = NC.features.getCurrentRank(NC.state.count);
      termPrint(`COUNTER: ${formatNumber(NC.state.count)} s | RANK: ${NC.features.getRankName(rank)} | STARS: ★ ${NC.state.meta.challenges.stars}`, "term-green");
    } else if (cmd === "oracle") {
      const digits = arg.replace(/[.,\s_]/g, "");
      if (!/^\d+$/.test(digits)) {
        termPrint("Usage: oracle 1000000", "term-err");
      } else {
        const res = NC.features.calcDateForTargetCount(BigInt(digits));
        termPrint(res.reached
          ? `Already passed (${formatDurationCompact(res.diffSec)} ago).`
          : `ETA: ${res.targetDateMs ? formatDateTime(res.targetDateMs) : "Far future"} (in ${formatDurationCompact(res.diffSec)})`, "term-cyan");
      }
    } else if (cmd === "theme") {
      const t = THEMES.find(x => x.id === arg.toLowerCase());
      const owned = NC.state.meta.shopOwned || {};
      if (!t || (t.shopItem && !owned[t.shopItem])) {
        termPrint("Available themes: green, cyan, gold, red, violet, custom (+ unlocked shop themes)", "term-err");
      } else {
        NC.state.meta.autoTheme = false;
        NC.state.meta.evolutionMode = false;
        NC.state.meta.theme = t.id;
        if (NC.ui) NC.ui.applyTheme(t.id);
        NC.storage.save();
        termPrint(`Theme switched -> ${t.id}`, "term-green");
      }
    } else if (cmd === "matrix") {
      if (NC.effects) NC.effects.setBackgroundMode("matrix");
      termPrint("Matrix rain projection active.", "term-green");
    } else if (cmd === "quote") {
      const pool = lang() === "en" ? QUOTES_EN : QUOTES_DE;
      termPrint(`"${pool[Math.floor(Math.random() * pool.length)]}"`, "term-gold");
    } else if (cmd === "calc") {
      const res = safeMathEval(arg);
      termPrint(res !== null ? `= ${res}` : "Invalid expression (use numbers & + - * / ( )).", res !== null ? "term-green" : "term-err");
    } else if (cmd === "say") {
      const msg = arg || tr("speech_tpl", { words: numberToWords(NC.state.count) });
      const ok = NC.audio && NC.audio.speakText(msg, lang(), NC.state.meta.volume);
      termPrint(ok ? `[SPEECH] ${msg}` : tr("speech_unsupported"), ok ? "term-cyan" : "term-err");
    } else if (cmd === "hack") {
      const steps = [
        "[01/04] Synchronizing quantum clock drift …",
        "[02/04] Verifying chronological integrity (1s = 1s) … OK",
        "[03/04] Scanning temporal anomalies … SIGNAL LOCKED",
        "[04/04] Access granted: Welcome, Chronos Keeper ∞"
      ];
      steps.forEach((s, i) => setTimeout(() => termPrint(s, i === 3 ? "term-gold" : "term-green"), i * 320));
    } else if (["chronos", "42", "datenschrauber", "konami"].includes(cmd)) {
      redeemTerminalSecret(cmd, 5);
    } else {
      termPrint(tr("term_unknown", { cmd }), "term-err");
    }
  }

  // ====================
  // #6 SEKUNDEN-ZEITREISE (HISTORISCHES ÄQUIVALENT)
  // ====================
  const HISTORY_ERAS = [
    { yrs: 0,           de: ["Digitales Zeitalter", "Smartphones, KI & Raumfahrt – deine Reise beginnt genau jetzt."], en: ["Digital Age", "Smartphones, AI & spaceflight – your journey begins right now."] },
    { yrs: 55,          de: ["Mondlandung & Weltraumzeitalter", "1969 betritt der erste Mensch den Mond."], en: ["Moon Landing & Space Age", "In 1969 humanity first walks on the Moon."] },
    { yrs: 150,         de: ["Industrielle Revolution", "Dampfmaschinen, Eisenbahnen & elektrisches Licht verändern die Welt."], en: ["Industrial Revolution", "Steam engines, railways & electricity reshape civilization."] },
    { yrs: 500,         de: ["Renaissance & Buchdruck", "Gutenberg, Leonardo da Vinci & die Entdeckung neuer Kontinente."], en: ["Renaissance & Printing Press", "Gutenberg, Leonardo da Vinci & global exploration."] },
    { yrs: 1000,        de: ["Hochmittelalter", "Kathedralen, Ritterburgen & erste Universitäten entstehen."], en: ["High Middle Ages", "Cathedrals, castles & the first universities rise."] },
    { yrs: 2000,        de: ["Römisches Imperium", "Aquädukte, Straßennetze & antike Philosophie prägen Europa."], en: ["Roman Empire", "Aqueducts, road networks & classical philosophy flourish."] },
    { yrs: 4500,        de: ["Pyramiden von Gizeh", "Im Alten Ägypten werden monumentale Weltwunder aus Stein errichtet."], en: ["Pyramids of Giza", "Monumental stone wonders rise in Ancient Egypt."] },
    { yrs: 10000,       de: ["Ende der letzten Eiszeit", "Die ersten Menschen werden sesshaft und beginnen Ackerbau."], en: ["End of the Last Ice Age", "Early humans settle down and invent agriculture."] },
    { yrs: 50000,       de: ["Altsteinzeit & Höhlenmalerei", "Die frühesten Kunstwerke der Menschheit entstehen im Fackelschein."], en: ["Paleolithic & Cave Art", "Humanity's earliest artworks appear by torchlight."] },
    { yrs: 300000,      de: ["Ursprung des Homo sapiens", "Unsere Spezies betritt erstmals die Bühne der Erdgeschichte."], en: ["Dawn of Homo sapiens", "Our species first steps onto the stage of Earth's history."] },
    { yrs: 2000000,     de: ["Frühe Eiszeiten", "Mammuts und Säbelzahntiger durchstreifen die Kontinente."], en: ["Early Ice Ages", "Mammoths and saber-toothed cats roam the continents."] },
    { yrs: 66000000,    de: ["Zeitalter der Dinosaurier", "T-Rex & Triceratops herrschen über eine urzeitliche Erde."], en: ["Age of Dinosaurs", "T-Rex & Triceratops rule a prehistoric Earth."] },
    { yrs: 540000000,   de: ["Kambrische Explosion", "Das komplexe Leben in den Urmeeren blüht schlagartig auf."], en: ["Cambrian Explosion", "Complex life blooms rapidly across ancient oceans."] },
    { yrs: 4540000000,  de: ["Entstehung der Erde", "Aus kosmischem Staub formt sich unser blauer Heimatplanet."], en: ["Birth of Earth", "Our home planet coalesces from cosmic dust."] },
    { yrs: 13800000000, de: ["Der Urknall", "Raum und Zeit selbst beginnen – älter als das Universum!"], en: ["The Big Bang", "Space and time themselves begin – older than the cosmos!"] }
  ];
  let historyScale = 1;

  function updateHistoryModule() {
    const eqEl = document.getElementById("hist-equiv");
    if (!eqEl) return;

    const eqYears = Number(NC.state.count) * historyScale;
    eqEl.textContent = formatNumber(Math.floor(eqYears));

    let curIdx = 0;
    for (let i = 0; i < HISTORY_ERAS.length; i++) {
      if (eqYears >= HISTORY_ERAS[i].yrs) curIdx = i;
    }

    const cur = HISTORY_ERAS[curIdx];
    const next = HISTORY_ERAS[curIdx + 1] || null;
    const isEn = lang() === "en";
    const copy = isEn ? cur.en : cur.de;

    document.getElementById("hist-era").textContent = copy[0];
    document.getElementById("hist-desc").textContent = copy[1];

    const nextEl = document.getElementById("hist-next");
    const barEl = document.getElementById("hist-bar");
    if (next) {
      const remYears = Math.max(0, next.yrs - eqYears);
      const remSec = BigInt(Math.ceil(remYears / historyScale));
      const pct = Math.max(0, Math.min(100, ((eqYears - cur.yrs) / (next.yrs - cur.yrs)) * 100));
      nextEl.textContent = `${(isEn ? next.en : next.de)[0]} (${formatDurationCompact(remSec)})`;
      barEl.style.width = pct.toFixed(1) + "%";
    } else {
      nextEl.textContent = "∞";
      barEl.style.width = "100%";
    }
  }

  // ====================
  // #7 SCI-FI-BORDCOMPUTER (SPRACHAUSGABE)
  // ====================
  function speakCurrentCount() {
    if (!NC.audio || !NC.audio.isSpeechSupported()) {
      if (NC.ui) NC.ui.showToast({ icon: "🗣", kicker: "BORDCOMPUTER", title: tr("speech_unsupported") });
      return;
    }
    const txt = tr("speech_tpl", { words: numberToWords(NC.state.count) });
    NC.audio.speakText(txt, lang(), Math.max(50, NC.state.meta.volume));
  }

  function onLiveTickSpeech() {
    if (!NC.state.meta.speechEnabled || !NC.audio) return;
    if (NC.state.count > 0n && NC.state.count % 1000n === 0n) {
      speakCurrentCount();
    }
  }

  // ====================
  // #8 GENERATIVER FINGERABDRUCK (NEON-MANDALA)
  // ====================
  let fpLive = true;
  let fpCustomSeed = null;

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function makePrng(seed) {
    let s = seed || 1;
    return () => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawFingerprintCanvas(canvas, seedStr) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(W, H) * 0.41;
    const pal = getThemePalette();
    const rand = makePrng(hashString(String(seedStr)));

    const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, W * 0.65);
    bg.addColorStop(0, "#0b1c17");
    bg.addColorStop(1, pal.bg);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Feine Sternenpunkte
    for (let i = 0; i < 65; i++) {
      ctx.globalAlpha = 0.12 + rand() * 0.42;
      ctx.fillStyle = i % 3 === 0 ? pal.gold : pal.cyan;
      ctx.beginPath();
      ctx.arc(rand() * W, rand() * H, 0.7 + rand() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    const petals = 5 + Math.floor(rand() * 10);
    const freq1 = 2 + Math.floor(rand() * 7);
    const freq2 = 3 + Math.floor(rand() * 9);
    const phase = rand() * Math.PI * 2;
    const layers = 3;

    for (let l = 0; l < layers; l++) {
      const col = l === 0 ? pal.green : (l === 1 ? pal.cyan : pal.gold);
      const rScale = 0.96 - l * 0.22;
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.72 - l * 0.14;
      ctx.lineWidth = Math.max(1.2, (W / 640) * (2.2 - l * 0.45));
      ctx.beginPath();
      const steps = 420;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const mod = 0.68 + 0.22 * Math.sin(t * petals + phase + l) + 0.1 * Math.cos(t * (freq1 + l) - phase);
        const r = R * rScale * mod;
        const x = cx + Math.cos(t) * r + Math.cos(t * freq2) * (R * 0.06);
        const y = cy + Math.sin(t) * r + Math.sin(t * freq2) * (R * 0.06);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Symmetrische Knotenringe
    ctx.globalAlpha = 0.85;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2 + phase;
      const x = cx + Math.cos(a) * R * 0.56;
      const y = cy + Math.sin(a) * R * 0.56;
      ctx.fillStyle = i % 2 === 0 ? pal.gold : pal.green;
      ctx.beginPath();
      ctx.arc(x, y, (W / 640) * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stempel unten
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = pal.words;
    ctx.font = `700 ${Math.round(W * 0.023)}px Consolas, monospace`;
    ctx.textAlign = "center";
    ctx.fillText(`NEON CHRONOS ∞ · #${formatNumber(BigInt(seedStr))}`, cx, H - Math.round(H * 0.04));
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
  }

  function renderFingerprint() {
    const canvas = document.getElementById("fp-canvas");
    if (!canvas) return;
    const seedStr = (fpLive || !fpCustomSeed) ? NC.state.count.toString() : fpCustomSeed;
    drawFingerprintCanvas(canvas, seedStr);

    const info = document.getElementById("fp-info");
    if (info) info.textContent = tr("fp_seed_info", { val: formatNumber(BigInt(seedStr)) });

    const liveBtn = document.getElementById("fp-live-btn");
    if (liveBtn) {
      liveBtn.textContent = fpLive ? tr("fp_live_on") : tr("fp_live_off");
      liveBtn.classList.toggle("active", fpLive);
    }
  }

  function downloadFingerprintWallpaper() {
    const seedStr = (fpLive || !fpCustomSeed) ? NC.state.count.toString() : fpCustomSeed;
    const off = document.createElement("canvas");
    off.width = 1200;
    off.height = 1200;
    drawFingerprintCanvas(off, seedStr);
    const a = document.createElement("a");
    a.download = `neon-chronos-art-${seedStr}.png`;
    a.href = off.toDataURL("image/png");
    document.body.appendChild(a);
    a.click();
    a.remove();
    NC.features.unlockAchievement("art_collector");
    if (NC.ui) {
      NC.ui.renderAchievements();
      NC.ui.showToast({ icon: "🎨", kicker: tr("fp_saved_k"), title: `#${formatNumber(BigInt(seedStr))}`, gold: true });
    }
  }

  // ====================
  // #9 ORBIT-KRAFTWERK & RAUMSTATION (18 MODULE × 5 LEVEL = 90 STUFEN)
  // ====================
  let orbRaf = null;
  const ORBIT_MAX_LVL = 5;

  function getOrbitLevel(id) {
    const raw = NC.state.meta.orbitBuilt && NC.state.meta.orbitBuilt[id];
    if (!raw) return 0;
    if (raw > 100) return 1; // Abwärtskompatibilität für alte Zeitstempel
    return Math.max(0, Math.min(ORBIT_MAX_LVL, Math.floor(raw)));
  }

  function getOrbitNextCost(baseCost, currentLvl) {
    if (currentLvl <= 0) return baseCost;
    return Math.round(baseCost * Math.pow(3, currentLvl));
  }

  function getAvailableOrbitEnergy() {
    const total = Number(NC.state.count > 1000000000000n ? 1000000000000n : NC.state.count);
    return Math.max(0, total - (NC.state.meta.orbitSpentEnergy || 0));
  }

  function renderOrbitGrid() {
    const grid = document.getElementById("orb-grid");
    const enEl = document.getElementById("orb-energy");
    const prEl = document.getElementById("orb-progress");
    if (!grid) return;

    const energy = getAvailableOrbitEnergy();
    if (enEl) enEl.textContent = tr("orb_energy_lbl", { val: formatNumber(energy) });

    let totalTiersDone = 0;
    const totalTiersMax = ORBIT_UPGRADES.length * ORBIT_MAX_LVL;

    grid.textContent = "";
    for (const up of ORBIT_UPGRADES) {
      const lvl = getOrbitLevel(up.id);
      totalTiersDone += lvl;
      const isMax = lvl >= ORBIT_MAX_LVL;
      const nextCost = getOrbitNextCost(up.cost, lvl);

      const card = document.createElement("div");
      card.className = "shop-card" + (lvl > 0 ? " owned" : "");

      const head = document.createElement("div");
      head.className = "mod-card-head";
      const title = document.createElement("div");
      title.className = "mod-card-title";
      title.textContent = `${up.icon} ${tr("orb_item_" + up.id)}`;
      const st = document.createElement("span");
      st.className = "mod-card-state";
      st.textContent = lvl > 0
        ? tr("orb_lvl", { lvl })
        : formatDurationCompact(BigInt(up.cost));
      head.append(title, st);

      const sub = document.createElement("div");
      sub.className = "mod-card-desc";
      sub.textContent = isMax
        ? "★★★★★"
        : `${"★".repeat(lvl)}${"☆".repeat(ORBIT_MAX_LVL - lvl)} · ≈ ${formatDurationCompact(BigInt(nextCost))}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "capsule-btn" + (isMax ? " secondary" : "");
      btn.disabled = isMax;
      if (isMax) btn.textContent = tr("orb_max");
      else if (lvl === 0) btn.textContent = tr("orb_build", { cost: formatNumber(nextCost) });
      else btn.textContent = tr("orb_upgrade", { next: lvl + 1, cost: formatNumber(nextCost) });

      btn.addEventListener("click", () => {
        if (isMax) return;
        if (getAvailableOrbitEnergy() < nextCost) {
          if (NC.ui) NC.ui.showToast({ icon: "⚡", kicker: "ORBIT", title: tr("orb_no_energy") });
          return;
        }
        NC.state.meta.orbitSpentEnergy = (NC.state.meta.orbitSpentEnergy || 0) + nextCost;
        NC.state.meta.orbitBuilt[up.id] = lvl + 1;
        NC.features.unlockAchievement("orbit_architect");
        if (NC.effects) NC.effects.triggerBurst({ gold: lvl + 1 === ORBIT_MAX_LVL, amount: 34 + lvl * 8 });
        if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
        NC.storage.save();
        if (NC.ui) NC.ui.renderAchievements();
        renderOrbitGrid();
      });

      card.append(head, sub, btn);
      grid.appendChild(card);
    }

    if (prEl) prEl.textContent = tr("orb_progress", { done: totalTiersDone, total: totalTiersMax });
  }

  function drawOrbitFrame(ts) {
    const canvas = document.getElementById("orb-canvas");
    if (!canvas) { orbRaf = null; return; }
    const isVisible = NC.state.meta.extrasOpen && NC.state.activeTabId === "orbit" && !document.hidden;
    if (!isVisible) { orbRaf = null; return; }

    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const t = (ts || 0) * 0.001;
    const pal = getThemePalette();
    const lv = (id) => getOrbitLevel(id);

    ctx.fillStyle = "rgba(4, 9, 10, 0.94)";
    ctx.fillRect(0, 0, W, H);

    // Kosmischer Nebel-Schleier (#12)
    if (lv("nebula_veil")) {
      const nLvl = lv("nebula_veil");
      const n1 = ctx.createRadialGradient(cx - 170, cy - 45, 10, cx - 170, cy - 45, 190 + nLvl * 18);
      n1.addColorStop(0, "rgba(192, 132, 252, 0.22)");
      n1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = n1;
      ctx.fillRect(0, 0, W, H);

      const n2 = ctx.createRadialGradient(cx + 185, cy + 40, 10, cx + 185, cy + 40, 175 + nLvl * 16);
      n2.addColorStop(0, "rgba(69, 232, 208, 0.2)");
      n2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = n2;
      ctx.fillRect(0, 0, W, H);
    }

    // Hintergrundsterne
    for (let i = 0; i < 48; i++) {
      const sx = ((i * 197 + 23) % W);
      const sy = ((i * 113 + 17) % H);
      ctx.globalAlpha = 0.2 + 0.25 * Math.sin(t * 1.4 + i);
      ctx.fillStyle = i % 4 === 0 ? pal.gold : pal.cyan;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }
    ctx.globalAlpha = 1;

    // Pulsar-Strahlenkranz (#17)
    if (lv("pulsar_towers")) {
      const rays = 4 + lv("pulsar_towers") * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.25);
      for (let i = 0; i < rays; i++) {
        ctx.rotate((Math.PI * 2) / rays);
        const grad = ctx.createLinearGradient(0, 0, 260, 0);
        grad.addColorStop(0, "rgba(214, 189, 120, 0.24)");
        grad.addColorStop(1, "rgba(214, 189, 120, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(260, -10);
        ctx.lineTo(260, 10);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Orbit-Bahnen
    [52, 80, 106, 130].forEach((r) => {
      ctx.strokeStyle = pal.green;
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 2.05, r * 0.88, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Mega-Ringwelt (#15)
    if (lv("ringworld")) {
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2 + lv("ringworld") * 0.5;
      ctx.globalAlpha = 0.48;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 295, 122, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 304, 126, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Asteroiden-Gürtel (#9)
    if (lv("asteroid_belt")) {
      const rocks = 18 + lv("asteroid_belt") * 6;
      for (let i = 0; i < rocks; i++) {
        const a = (i / rocks) * Math.PI * 2 + t * 0.18;
        const rx = 228 + (i % 3) * 8;
        const ry = 98 + (i % 3) * 4;
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = i % 2 === 0 ? pal.words : pal.gold;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 1.6 + (i % 2) * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Zentralplanet (Neon Chronos Kern)
    const pGrad = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 30);
    pGrad.addColorStop(0, pal.green);
    pGrad.addColorStop(0.65, pal.cyan);
    pGrad.addColorStop(1, "#061914");
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 26, 0, Math.PI * 2);
    ctx.fill();

    // Planetarer Plasma-Schild (#11)
    if (lv("plasma_shield")) {
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.5 + lv("plasma_shield") * 0.35;
      ctx.globalAlpha = 0.45 + 0.2 * Math.sin(t * 3);
      ctx.beginPath();
      ctx.arc(cx, cy, 34 + lv("plasma_shield") * 1.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Solar-Kollektorring (#2)
    if (lv("solar_ring")) {
      const rings = Math.min(3, Math.ceil(lv("solar_ring") / 2));
      for (let r = 0; r < rings; r++) {
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 2.2 - r * 0.4;
        ctx.globalAlpha = 0.72 - r * 0.15;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 48 + r * 6, 16 + r * 2.5, -0.25, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Dyson-Lichtkrone (#8)
    if (lv("dyson")) {
      const cnt = Math.min(3, lv("dyson"));
      for (let i = 0; i < cnt; i++) {
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 42 + i * 3, 24 + i * 5, t * 0.3 + i * 1.05, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Äonen-Zitadelle (#18)
    if (lv("aeon_citadel")) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.15);
      ctx.strokeStyle = pal.gold;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1.5;
      const sides = 6;
      const rad = 58 + lv("aeon_citadel") * 2;
      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const a = (i / sides) * Math.PI * 2;
        const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    // Orbitende Objekte
    const drawOrbiter = (rx, ry, speed, offset, size, color, ring = false) => {
      const a = t * speed + offset;
      const x = cx + Math.cos(a) * rx;
      const y = cy + Math.sin(a) * ry;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      if (ring) {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(x, y, size + 5 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      return { x, y, a };
    };

    if (lv("sat_1")) drawOrbiter(106, 46, 1.1, 0, 4 + lv("sat_1") * 0.4, pal.green, lv("sat_1") >= 3);
    if (lv("sat_2")) drawOrbiter(106, 46, 1.1, Math.PI, 4 + lv("sat_2") * 0.4, pal.cyan, lv("sat_2") >= 3);
    if (lv("moon_base")) drawOrbiter(164, 70, 0.55, 1.2, 7.5 + lv("moon_base") * 0.5, "#e8f6ff", lv("moon_base") >= 4);
    if (lv("twin_moon")) {
      const m2 = drawOrbiter(164, 70, 0.55, 4.35, 6.5 + lv("twin_moon") * 0.4, "#c084fc", true);
      ctx.fillStyle = pal.gold;
      ctx.beginPath();
      ctx.arc(m2.x + Math.cos(t * 3.5) * 14, m2.y + Math.sin(t * 3.5) * 14, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (lv("beacon")) drawOrbiter(164, 70, -0.7, 2.7, 4.5 + lv("beacon") * 0.4, pal.gold, true);
    if (lv("comet")) drawOrbiter(216, 93, 0.85, 0.5, 4 + lv("comet") * 0.35, pal.cyan, true);
    if (lv("stargate")) drawOrbiter(216, 93, 0.32, 3.5, 6.5 + lv("stargate") * 0.45, pal.gold, true);

    // Wächter-Raumflotte (#13)
    if (lv("fleet")) {
      const ships = 2 + lv("fleet");
      for (let i = 0; i < ships; i++) {
        const a = t * 0.95 + (i * Math.PI * 2) / ships;
        const x = cx + Math.cos(a) * 135;
        const y = cy + Math.sin(a) * 58;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = pal.green;
        ctx.beginPath();
        ctx.moveTo(6, 0); ctx.lineTo(-4, -3.5); ctx.lineTo(-4, 3.5); ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Einstein-Rosen-Wurmloch (#14)
    if (lv("wormhole")) {
      const wx = W - 78, wy = 56;
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "#c084fc" : pal.cyan;
        ctx.globalAlpha = 0.65 - i * 0.15;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wx, wy, 10 + i * 6 + Math.sin(t * 4 + i) * 2, t * 2 + i, t * 2 + i + Math.PI * 1.4);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Goldener Begleitstern (#16)
    if (lv("binary_star")) {
      const a = t * 0.24 + 2.1;
      const sx = cx + Math.cos(a) * 268;
      const sy = cy + Math.sin(a) * 114;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 18 + lv("binary_star") * 2);
      sg.addColorStop(0, "#fff8d6");
      sg.addColorStop(0.45, pal.gold);
      sg.addColorStop(1, "rgba(214, 189, 120, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, 18 + lv("binary_star") * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    orbRaf = requestAnimationFrame(drawOrbitFrame);
  }

  function syncOrbitLoop() {
    const shouldRun = NC.state.meta.extrasOpen && NC.state.activeTabId === "orbit" && !document.hidden;
    if (shouldRun && !orbRaf) orbRaf = requestAnimationFrame(drawOrbitFrame);
    else if (!shouldRun && orbRaf) { cancelAnimationFrame(orbRaf); orbRaf = null; }
  }

  // ====================
  // #10 ZEITRAFFER-RÜCKBLICK IM ZEITSTRAHL
  // ====================
  let cinemaTimer = null;
  let cinemaSlides = [];
  let cinemaIdx = 0;

  function buildCinemaSlides() {
    const { count, startTimestamp, meta } = NC.state;
    const slides = [
      { kicker: tr("tl_type_start"), title: "NEON CHRONOS · 0 s", sub: formatDateTime(startTimestamp) }
    ];
    for (const m of MILESTONES) {
      if (count >= m.target) {
        slides.push({
          kicker: tr("tl_type_ms"),
          title: `★ ${NC.features.getMilestoneLabel(m)}`,
          sub: `${formatNumber(m.target)} s`
        });
      }
    }
    for (const r of RANKS) {
      if (r.minSec > 0n && count >= r.minSec) {
        slides.push({
          kicker: tr("tl_type_rank"),
          title: `${r.symbol} ${NC.features.getRankName(r)}`,
          sub: NC.features.getRankReq(r)
        });
      }
    }
    for (const s of meta.snapshots.slice(0, 6).reverse()) {
      const sealed = s.unlockAt && Date.now() < s.unlockAt && !s.unsealed;
      slides.push({
        kicker: tr("tl_type_cap"),
        title: sealed ? "🔒 …" : s.note,
        sub: `${formatNumber(BigInt(s.countStr))} s · ${formatDateTime(s.timestamp)}`
      });
    }
    slides.push({
      kicker: "NEON CHRONOS ∞",
      title: tr("tl_cinema_end", { val: formatNumber(count) }),
      sub: formatDateTime(Date.now())
    });
    return slides;
  }

  function stopTimelineCinema() {
    clearInterval(cinemaTimer);
    cinemaTimer = null;
    const stage = document.getElementById("tl-cinema-stage");
    const btn = document.getElementById("tl-play-btn");
    if (stage) stage.classList.remove("visible");
    if (btn) btn.textContent = tr("tl_play_btn");
  }

  function showCinemaSlide(idx) {
    const s = cinemaSlides[idx];
    if (!s) { stopTimelineCinema(); return; }
    const kEl = document.getElementById("tl-cinema-kicker");
    const tEl = document.getElementById("tl-cinema-title");
    const sEl = document.getElementById("tl-cinema-sub");
    if (kEl) kEl.textContent = `${s.kicker} (${idx + 1}/${cinemaSlides.length})`;
    if (tEl) tEl.textContent = s.title;
    if (sEl) sEl.textContent = s.sub;
    if (NC.audio && NC.state.meta.volume > 0) {
      NC.audio.playDigitNote(idx % 10, "pentatonic", NC.state.meta.volume * 0.7, 0, idx === cinemaSlides.length - 1);
    }
  }

  function toggleTimelineCinema() {
    if (cinemaTimer) {
      stopTimelineCinema();
      return;
    }
    cinemaSlides = buildCinemaSlides();
    cinemaIdx = 0;
    const stage = document.getElementById("tl-cinema-stage");
    const btn = document.getElementById("tl-play-btn");
    if (stage) stage.classList.add("visible");
    if (btn) btn.textContent = tr("tl_stop_btn");
    if (NC.audio) NC.audio.ensureAudioContext();
    showCinemaSlide(0);
    cinemaTimer = setInterval(() => {
      cinemaIdx += 1;
      if (cinemaIdx >= cinemaSlides.length) {
        stopTimelineCinema();
      } else {
        showCinemaSlide(cinemaIdx);
      }
    }, 2200);
  }

  // ====================
  // EVENTS, INIT & LIFECYCLE
  // ====================
  function bindEvents() {
    // Organismus Replay
    const orgBtn = document.getElementById("org-replay-btn");
    if (orgBtn) {
      orgBtn.addEventListener("click", () => {
        orgReplaying = true;
        orgReplayStart = performance.now();
        orgBtn.textContent = tr("org_replaying");
        syncOrganismLoop();
      });
    }

    // Sekunden-Melodie
    const melPlay = document.getElementById("mel-play-btn");
    if (melPlay) {
      melPlay.addEventListener("click", () => {
        if (!NC.audio) return;
        NC.audio.playNumberArpeggio(
          NC.state.count.toString(),
          NC.state.meta.melodyScale || "pentatonic",
          Math.max(50, NC.state.meta.volume),
          (d) => flashMelodyKey(d)
        );
      });
    }
    const melAuto = document.getElementById("mel-auto-btn");
    if (melAuto) {
      melAuto.addEventListener("click", () => {
        NC.state.meta.melodyAutoTick = !NC.state.meta.melodyAutoTick;
        if (NC.state.meta.melodyAutoTick && NC.audio) NC.audio.ensureAudioContext();
        NC.storage.save();
        renderMelodyUI();
      });
    }
    document.querySelectorAll(".mel-scale-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        NC.state.meta.melodyScale = btn.dataset.scale;
        NC.storage.save();
        renderMelodyUI();
      });
    });

    // Geheim-Terminal
    const termForm = document.getElementById("term-form");
    const termIn = document.getElementById("term-input");
    if (termForm && termIn) {
      termForm.addEventListener("submit", (e) => {
        e.preventDefault();
        runTerminalCommand(termIn.value);
        termIn.value = "";
      });
    }

    // Sekunden-Zeitreise Skala
    document.querySelectorAll(".hist-scale-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        historyScale = Number(btn.dataset.hscale) || 1;
        document.querySelectorAll(".hist-scale-btn").forEach(b => b.classList.toggle("active", b === btn));
        updateHistoryModule();
      });
    });

    // Bordcomputer-Stimme (#7)
    const spToggle = document.getElementById("speech-toggle");
    if (spToggle) {
      spToggle.addEventListener("click", () => {
        if (!NC.audio || !NC.audio.isSpeechSupported()) {
          if (NC.ui) NC.ui.showToast({ icon: "🗣", kicker: "BORDCOMPUTER", title: tr("speech_unsupported") });
          return;
        }
        NC.state.meta.speechEnabled = !NC.state.meta.speechEnabled;
        NC.storage.save();
        renderSpeechControls();
        if (NC.state.meta.speechEnabled) speakCurrentCount();
      });
    }
    const spNow = document.getElementById("speech-now-btn");
    if (spNow) spNow.addEventListener("click", speakCurrentCount);

    // Fingerabdruck-Kunst (#8)
    const fpLiveBtn = document.getElementById("fp-live-btn");
    if (fpLiveBtn) {
      fpLiveBtn.addEventListener("click", () => {
        fpLive = !fpLive;
        if (!fpLive) fpCustomSeed = NC.state.count.toString();
        renderFingerprint();
      });
    }
    const fpApply = document.getElementById("fp-apply-btn");
    const fpIn = document.getElementById("fp-seed-in");
    if (fpApply && fpIn) {
      fpApply.addEventListener("click", () => {
        const cleaned = fpIn.value.replace(/[.,\s_]/g, "").trim();
        if (!/^\d+$/.test(cleaned)) return;
        fpLive = false;
        fpCustomSeed = cleaned;
        renderFingerprint();
      });
    }
    const fpDl = document.getElementById("fp-dl-btn");
    if (fpDl) fpDl.addEventListener("click", downloadFingerprintWallpaper);

    // Zeitraffer im Zeitstrahl (#10)
    const tlPlay = document.getElementById("tl-play-btn");
    if (tlPlay) tlPlay.addEventListener("click", toggleTimelineCinema);
  }

  function renderSpeechControls() {
    const spToggle = document.getElementById("speech-toggle");
    if (spToggle) {
      spToggle.textContent = NC.state.meta.speechEnabled ? tr("speech_on") : tr("speech_off");
      spToggle.classList.toggle("active", Boolean(NC.state.meta.speechEnabled));
    }
  }

  function openTerminal() {
    const modal = document.getElementById("terminal-modal");
    const out = document.getElementById("term-output");
    const inp = document.getElementById("term-input");
    if (!modal) return;
    if (out && !out.children.length) termPrint(tr("term_welcome"), "term-cyan");
    modal.classList.add("open");
    if (inp) setTimeout(() => inp.focus(), 60);
  }

  function init() {
    bindEvents();
    renderAll();
  }

  function renderAll() {
    updatePlanets();
    renderMelodyUI();
    updateHistoryModule();
    renderSpeechControls();
    renderFingerprint();
    renderOrbitGrid();
    syncOrganismLoop();
    syncOrbitLoop();
  }

  function onTick(isLiveTick, isPatternHit) {
    if (NC.state.activeTabId === "planets") updatePlanets();
    if (NC.state.activeTabId === "history") updateHistoryModule();
    if (NC.state.activeTabId === "fingerprint" && fpLive) renderFingerprint();
    if (NC.state.activeTabId === "orbit") {
      const enEl = document.getElementById("orb-energy");
      if (enEl) enEl.textContent = tr("orb_energy_lbl", { val: formatNumber(getAvailableOrbitEnergy()) });
    }
    if (isLiveTick) {
      onMelodyLiveTick(isPatternHit);
      onLiveTickSpeech();
    }
  }

  NC.cosmic = {
    init,
    renderAll,
    onTick,
    syncOrganismLoop,
    syncOrbitLoop,
    updatePlanets,
    renderMelodyUI,
    updateHistoryModule,
    renderSpeechControls,
    renderFingerprint,
    renderOrbitGrid,
    openTerminal,
    speakCurrentCount,
    stopTimelineCinema
  };
})(window.NeonChronos = window.NeonChronos || {});
