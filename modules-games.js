/* ==========================================================================
   NEON CHRONOS – Minispiele (#7–#11) & Seltene Zeit-Anomalien (#3)
   ========================================================================== */
(function (NC) {
  "use strict";

  const { ANOMALY_RELICS } = NC.config;
  const { formatNumber } = NC.formatters;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function addStars(amount) {
    NC.state.meta.challenges.stars = (NC.state.meta.challenges.stars || 0) + amount;
    NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    if (NC.world) NC.world.renderChallenges();
    if (NC.plus) NC.plus.renderShop();
  }

  // ====================
  // #3 SELTENE ZEIT-ANOMALIEN (LIVE-EVENTS)
  // ====================
  let anomalyTimer = null;
  let anomalyHideTimer = null;
  let anomalySpawnedAt = 0;
  let anomalyRarity = "base"; // "base" (<12 Relikte) | "common" | "rare" | "legendary" (Äonen-Archiv!)
  let nextAnomalyAt = Date.now() + 75000 + Math.random() * 65000;

  function spawnAnomaly() {
    if (!NC.state || !NC.state.meta || !NC.state.meta.gamingMode) return;
    const orb = document.getElementById("anomaly-orb");
    if (!orb || document.hidden || document.body.classList.contains("focus-mode")) return;
    if (orb.classList.contains("visible")) return;

    const relicsCount = Object.keys(NC.state.meta.relics || {}).length;
    const inAeonPhase = relicsCount >= ANOMALY_RELICS.length;

    orb.classList.remove("orb-common", "orb-rare", "orb-legendary");
    let visibleMs = 15000;

    if (inAeonPhase) {
      const roll = Math.random();
      if (roll < 0.01) {
        anomalyRarity = "legendary";
        visibleMs = 6000;
        orb.classList.add("orb-legendary");
        orb.textContent = tr("aeon_orb_legendary");
      } else if (roll < 0.19) {
        anomalyRarity = "rare";
        visibleMs = 9000;
        orb.classList.add("orb-rare");
        orb.textContent = tr("aeon_orb_rare");
      } else {
        anomalyRarity = "common";
        visibleMs = 14000;
        orb.classList.add("orb-common");
        orb.textContent = tr("aeon_orb_common");
      }
    } else {
      anomalyRarity = "base";
      orb.textContent = tr("anomaly_orb_text");
    }

    const topPct = 18 + Math.random() * 58;
    const onLeft = Math.random() < 0.5;
    orb.style.top = topPct + "%";
    orb.style.left = onLeft ? "18px" : "";
    orb.style.right = onLeft ? "" : "18px";
    anomalySpawnedAt = Date.now();
    orb.classList.add("visible");

    clearTimeout(anomalyHideTimer);
    anomalyHideTimer = setTimeout(() => {
      orb.classList.remove("visible");
      // Phase I (<12 Relikte): ~2–3,5 Min. · Phase II (100-Äonen-Archiv): 20–30 Min. (1–1,5 Jahre Langzeit-Ziel!)
      nextAnomalyAt = Date.now() + (inAeonPhase ? (1200000 + Math.random() * 600000) : (115000 + Math.random() * 95000));
    }, visibleMs);
  }

  function catchAnomaly() {
    const orb = document.getElementById("anomaly-orb");
    if (orb) orb.classList.remove("visible");
    clearTimeout(anomalyHideTimer);
    const reactionMs = anomalySpawnedAt ? Math.max(50, Date.now() - anomalySpawnedAt) : null;
    const relics = NC.state.meta.relics;
    const missing = ANOMALY_RELICS.filter(r => !relics[r.id]);
    const inAeonAfter = missing.length <= 1;
    nextAnomalyAt = Date.now() + (inAeonAfter ? (1200000 + Math.random() * 600000) : (125000 + Math.random() * 105000));

    // Phase II: 100-Äonen-Archiv (sobald alle 12 Basis-Relikte voll sind!)
    if (missing.length === 0 && NC.rpg && NC.rpg.catchAeonOrb) {
      const rar = anomalyRarity === "base" ? "common" : anomalyRarity;
      const res = NC.rpg.catchAeonOrb(rar, reactionMs);
      if (NC.effects) NC.effects.triggerBurst({ gold: rar === "legendary", amount: rar === "legendary" ? 65 : 42 });
      if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      if (NC.ui && NC.ui.showToast) {
        const secStr = reactionMs ? (reactionMs / 1000).toFixed(2) : "–";
        const rIcon = rar === "legendary" ? "🟡" : (rar === "rare" ? "🔵" : "🟢");
        NC.ui.showToast({
          icon: rIcon,
          kicker: tr("aeon_caught_k", { rarity: tr("aeon_r_" + rar) }),
          title: `${tr("aeon_ep_" + res.epoch)} · #${res.totalFound}/100`,
          desc: tr(res.isNew ? "aeon_caught_new" : "aeon_caught_dup", { n: res.totalFound, sec: secStr, xp: res.xp, ess: res.ess, st: res.st }),
          gold: rar === "legendary"
        });
      }
      const rpgModal = document.getElementById("rpg-modal");
      if (rpgModal && rpgModal.classList.contains("open") && NC.rpgHub) NC.rpgHub.renderHub();
      return;
    }

    const pick = missing[Math.floor(Math.random() * missing.length)];
    relics[pick.id] = Date.now();
    if (NC.rpg && NC.rpg.recordTimeCatch) NC.rpg.recordTimeCatch("anomaly");
    addStars(5);
    if (NC.rpg) NC.rpg.addRewards({ xp: 15, essence: 10, seasonXp: 15, silent: true });
    NC.features.unlockAchievement("anomaly_hunter");
    if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 46 });
    if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
    if (NC.ui && NC.ui.showToast) {
      const pct = NC.rpg ? NC.rpg.getRelicXpBonusPct() : Object.keys(relics).length * 2;
      NC.ui.showToast({
        icon: pick.icon,
        kicker: tr("anomaly_caught_k"),
        title: tr("relic_" + pick.id),
        desc: tr("rpg_anom_new_d", { pct }),
        gold: true
      });
      NC.ui.renderRelics();
    }
    // Wenn dies das 12. Basis-Relikt war -> Imposante Triumph-Feier & Phase II freischalten!
    if (NC.rpg && NC.rpg.checkAeonUnlock) NC.rpg.checkAeonUnlock(true);
    NC.storage.save();
  }

  function checkAnomalySpawn() {
    if (!NC.state || !NC.state.meta || !NC.state.meta.gamingMode) return;
    if (document.hidden || document.body.classList.contains("focus-mode")) return;
    if (Date.now() >= nextAnomalyAt) {
      spawnAnomaly();
    }
  }

  // ====================
  // #7 SEKUNDEN-SNIPER (MILLISEKUNDEN-PRÄZISION)
  // ====================
  let sniperRaf = null;
  let sniperCombo = 0;

  function isPaneVisible(id) {
    const pane = document.getElementById(id);
    const panel = document.getElementById("extras-panel");
    return Boolean(pane && panel && !panel.hidden && pane.classList.contains("active") && !document.hidden);
  }

  function stepSniper() {
    if (!isPaneVisible("tab-sniper")) {
      sniperRaf = null;
      return;
    }
    const ms = Date.now() % 1000;
    // Zentrum der Skala = 0 ms (.500 bis .999 -> links 0..50%, .000 bis .499 -> rechts 50..100%)
    const posPct = ((ms + 500) % 1000) / 10;
    const needle = document.getElementById("sniper-needle");
    const msDisp = document.getElementById("sniper-ms");
    if (needle) needle.style.left = posPct + "%";
    if (msDisp) msDisp.textContent = "." + String(ms).padStart(3, "0") + " s";
    sniperRaf = requestAnimationFrame(stepSniper);
  }

  function syncSniperLoop() {
    renderSniperStats();
    if (isPaneVisible("tab-sniper") && !sniperRaf) {
      sniperRaf = requestAnimationFrame(stepSniper);
    }
  }

  function renderSniperStats() {
    const el = document.getElementById("sniper-stats");
    if (!el) return;
    const gs = NC.state.meta.gameStats;
    el.textContent = tr("sniper_stats", {
      combo: sniperCombo,
      best: gs.sniperBestCombo,
      bestMs: gs.sniperBestMs !== null ? `±${gs.sniperBestMs} ms` : "–"
    });
  }

  function fireSniper() {
    const ms = Date.now() % 1000;
    const err = Math.min(ms, 1000 - ms);
    const gs = NC.state.meta.gameStats;
    if (gs.sniperBestMs === null || err < gs.sniperBestMs) gs.sniperBestMs = err;

    let ratingKey = "sniper_r_miss";
    if (err <= 45) {
      ratingKey = "sniper_r_perfect";
      sniperCombo += 1;
      addStars(2);
      if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 30 });
      if (NC.audio) NC.audio.playGameTone(1046, 0.14, NC.state.meta.volume);
    } else if (err <= 115) {
      ratingKey = "sniper_r_great";
      sniperCombo += 1;
      if (NC.audio) NC.audio.playGameTone(784, 0.1, NC.state.meta.volume);
    } else if (err <= 190) {
      ratingKey = "sniper_r_ok";
      if (NC.audio) NC.audio.playGameTone(587, 0.08, NC.state.meta.volume);
    } else {
      sniperCombo = 0;
      if (NC.audio) NC.audio.playGameTone(220, 0.14, NC.state.meta.volume);
    }

    if (sniperCombo > gs.sniperBestCombo) gs.sniperBestCombo = sniperCombo;
    const fb = document.getElementById("sniper-feedback");
    if (fb) fb.textContent = tr("sniper_hit", { ms: err, rating: tr(ratingKey) });
    NC.storage.save();
    renderSniperStats();
  }

  // ====================
  // #8 REAKTIONS-RADAR (REFLEX-TEST)
  // ====================
  let reflexState = "idle"; // "idle" | "wait" | "go"
  let reflexTimer = null;
  let reflexGoPerf = 0;
  let reflexHistory = [];

  function renderReflexUI() {
    const pad = document.getElementById("reflex-pad");
    const bestEl = document.getElementById("reflex-best");
    if (!pad) return;
    pad.classList.remove("wait", "go");
    if (reflexState === "wait") {
      pad.classList.add("wait");
      pad.textContent = tr("reflex_wait");
    } else if (reflexState === "go") {
      pad.classList.add("go");
      pad.textContent = tr("reflex_go");
    } else {
      pad.textContent = tr("reflex_idle");
    }
    const best = NC.state.meta.gameStats.reflexBestMs;
    if (bestEl) bestEl.textContent = tr("reflex_best", { best: best !== null ? `${best} ms` : "–" });
  }

  function clickReflexPad() {
    const fb = document.getElementById("reflex-feedback");
    if (reflexState === "idle") {
      reflexState = "wait";
      renderReflexUI();
      clearTimeout(reflexTimer);
      reflexTimer = setTimeout(() => {
        reflexState = "go";
        reflexGoPerf = performance.now();
        renderReflexUI();
        if (NC.audio) NC.audio.playGameTone(880, 0.08, NC.state.meta.volume);
      }, 1400 + Math.random() * 2800);
    } else if (reflexState === "wait") {
      clearTimeout(reflexTimer);
      reflexState = "idle";
      if (fb) fb.textContent = tr("reflex_early");
      if (NC.audio) NC.audio.playGameTone(200, 0.16, NC.state.meta.volume);
      renderReflexUI();
    } else if (reflexState === "go") {
      const ms = Math.max(1, Math.round(performance.now() - reflexGoPerf));
      reflexState = "idle";
      reflexHistory.push(ms);
      if (reflexHistory.length > 5) reflexHistory.shift();
      const avg = Math.round(reflexHistory.reduce((a, b) => a + b, 0) / reflexHistory.length);

      const gs = NC.state.meta.gameStats;
      if (gs.reflexBestMs === null || ms < gs.reflexBestMs) gs.reflexBestMs = ms;
      if (ms <= 240) addStars(2);
      NC.storage.save();

      if (fb) fb.textContent = tr("reflex_res", { ms, avg: `${avg} ms (${reflexHistory.length}/5)` });
      renderReflexUI();
    }
  }

  // ====================
  // #9 RHYTHMUS-PULS (TAKT-GEDÄCHTNIS)
  // ====================
  let rhythmLevel = 1;
  let rhythmPhase = "idle"; // "idle" | "playing" | "input"
  let rhythmPattern = []; // ms intervals
  let rhythmTaps = [];
  let rhythmTimers = [];

  function clearRhythmTimers() {
    rhythmTimers.forEach(clearTimeout);
    rhythmTimers = [];
  }

  function generateRhythmPattern(lvl) {
    const steps = Math.min(8, 3 + lvl);
    const choices = [340, 500, 680];
    const intervals = [];
    for (let i = 0; i < steps - 1; i++) {
      intervals.push(choices[Math.floor(Math.random() * choices.length)]);
    }
    return intervals;
  }

  function flashLamp(ms = 140) {
    const lamp = document.getElementById("rhythm-lamp");
    if (!lamp) return;
    lamp.classList.add("lit");
    if (NC.audio) NC.audio.playGameTone(740, 0.09, NC.state.meta.volume);
    setTimeout(() => lamp.classList.remove("lit"), ms);
  }

  function renderRhythmUI() {
    const playBtn = document.getElementById("rhythm-play-btn");
    const tapBtn = document.getElementById("rhythm-tap-btn");
    const bestEl = document.getElementById("rhythm-best");
    if (!playBtn) return;

    playBtn.textContent = tr("rhythm_play", { lvl: rhythmLevel });
    playBtn.disabled = rhythmPhase === "playing";
    const total = rhythmPattern.length + 1;
    tapBtn.textContent = tr("rhythm_tap", { done: rhythmTaps.length, total: rhythmPattern.length ? total : 4 });
    tapBtn.disabled = rhythmPhase !== "input";
    if (bestEl) bestEl.textContent = tr("rhythm_best", { lvl: NC.state.meta.gameStats.rhythmBestLvl });
  }

  function startRhythmRound() {
    clearRhythmTimers();
    rhythmPattern = generateRhythmPattern(rhythmLevel);
    rhythmTaps = [];
    rhythmPhase = "playing";
    const fb = document.getElementById("rhythm-feedback");
    if (fb) fb.textContent = tr("rhythm_watching");
    renderRhythmUI();

    let offset = 350;
    rhythmTimers.push(setTimeout(() => flashLamp(), offset));
    for (const gap of rhythmPattern) {
      offset += gap;
      rhythmTimers.push(setTimeout(() => flashLamp(), offset));
    }
    rhythmTimers.push(setTimeout(() => {
      rhythmPhase = "input";
      if (fb) fb.textContent = tr("rhythm_your_turn");
      renderRhythmUI();
    }, offset + 380));
  }

  function tapRhythm() {
    if (rhythmPhase !== "input") return;
    flashLamp(110);
    rhythmTaps.push(performance.now());
    const needed = rhythmPattern.length + 1;
    renderRhythmUI();

    if (rhythmTaps.length >= needed) {
      rhythmPhase = "idle";
      let totalErr = 0;
      for (let i = 0; i < rhythmPattern.length; i++) {
        const actualGap = rhythmTaps[i + 1] - rhythmTaps[i];
        totalErr += Math.abs(actualGap - rhythmPattern[i]);
      }
      const avgErr = Math.round(totalErr / rhythmPattern.length);
      const fb = document.getElementById("rhythm-feedback");

      if (avgErr <= 185) {
        if (fb) fb.textContent = tr("rhythm_win", { lvl: rhythmLevel, err: avgErr });
        if (rhythmLevel > NC.state.meta.gameStats.rhythmBestLvl) {
          NC.state.meta.gameStats.rhythmBestLvl = rhythmLevel;
        }
        addStars(3);
        rhythmLevel = Math.min(10, rhythmLevel + 1);
        if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 30 });
        NC.storage.save();
      } else {
        if (fb) fb.textContent = tr("rhythm_fail", { lvl: rhythmLevel, err: avgErr });
      }
      renderRhythmUI();
    }
  }

  // ====================
  // #10 ZAHLEN- & ZEIT-QUIZ
  // ====================
  const QUIZ_BANK = [
    {
      de: { q: "Wie viele Sekunden hat ein normaler Tag (24 Stunden)?", opts: ["86.400", "43.200", "100.000", "64.800"], ans: 0 },
      en: { q: "How many seconds are in a standard 24-hour day?", opts: ["86,400", "43,200", "100,000", "64,800"], ans: 0 }
    },
    {
      de: { q: "Wie viele Sekunden hat ein reguläres Jahr (365 Tage)?", opts: ["31.536.000", "36.500.000", "28.800.000", "30.000.000"], ans: 0 },
      en: { q: "How many seconds are in a regular 365-day year?", opts: ["31,536,000", "36,500,000", "28,800,000", "30,000,000"], ans: 0 }
    },
    {
      de: { q: "Wie lange braucht Licht ungefähr von der Sonne bis zur Erde?", opts: ["ca. 8 Min. 20 Sek.", "ca. 1 Sekunde", "ca. 45 Minuten", "ca. 2 Stunden"], ans: 0 },
      en: { q: "Roughly how long does sunlight take to reach Earth?", opts: ["~8 min 20 sec", "~1 second", "~45 minutes", "~2 hours"], ans: 0 }
    },
    {
      de: { q: "Etwa wie viele Jahre entsprechen 1 Milliarde Sekunden (1 Gigasekunde)?", opts: ["ca. 31,7 Jahre", "ca. 3,17 Jahre", "ca. 100 Jahre", "ca. 11,5 Jahre"], ans: 0 },
      en: { q: "Roughly how many years equal 1 billion seconds (1 gigasecond)?", opts: ["~31.7 years", "~3.17 years", "~100 years", "~11.5 years"], ans: 0 }
    },
    {
      de: { q: "Wie viele Sekunden umfasst genau eine Woche?", opts: ["604.800", "504.000", "700.000", "432.000"], ans: 0 },
      en: { q: "How many seconds are in exactly one week?", opts: ["604,800", "504,000", "700,000", "432,000"], ans: 0 }
    },
    {
      de: { q: "Was ist 1 Million Sekunden ungefähr in Tagen?", opts: ["ca. 11,6 Tage", "ca. 1,1 Tage", "ca. 116 Tage", "ca. 30 Tage"], ans: 0 },
      en: { q: "Roughly how many days is 1 million seconds?", opts: ["~11.6 days", "~1.1 days", "~116 days", "~30 days"], ans: 0 }
    },
    {
      de: { q: "Welche Zweierpotenz liegt am nächsten bei 1.000?", opts: ["1.024 (2¹⁰)", "512 (2⁹)", "2.048 (2¹¹)", "999"], ans: 0 },
      en: { q: "Which power of two is closest to 1,000?", opts: ["1,024 (2¹⁰)", "512 (2⁹)", "2,048 (2¹¹)", "999"], ans: 0 }
    },
    {
      de: { q: "Wie lange dauert ein voller Mondphasen-Zyklus (Neumond zu Neumond)?", opts: ["ca. 29,53 Tage", "ca. 24,0 Tage", "ca. 31,0 Tage", "ca. 14,5 Tage"], ans: 0 },
      en: { q: "How long is one complete lunar phase cycle (New Moon to New Moon)?", opts: ["~29.53 days", "~24.0 days", "~31.0 days", "~14.5 days"], ans: 0 }
    },
    {
      de: { q: "Welches Jahr ist ein Schaltjahr?", opts: ["2028", "2026", "2100", "2027"], ans: 0 },
      en: { q: "Which of these years is a leap year?", opts: ["2028", "2026", "2100", "2027"], ans: 0 }
    },
    {
      de: { q: "Wofür steht die Abkürzung UTC?", opts: ["Koordinierte Weltzeit", "Universal Timer Clock", "Ultra Time Counter", "Union Time Code"], ans: 0 },
      en: { q: "What does UTC stand for?", opts: ["Coordinated Universal Time", "Universal Timer Clock", "Ultra Time Counter", "Unified Time Code"], ans: 0 }
    },
    {
      de: { q: "Wie viele Zeitzonen umspannen die Erde theoretisch (je 15° Längengrad)?", opts: ["24", "12", "36", "48"], ans: 0 },
      en: { q: "How many theoretical 15°-longitude time zones span the Earth?", opts: ["24", "12", "36", "48"], ans: 0 }
    },
    {
      de: { q: "Was bedeutet die Zahl 0xFF im Dezimalsystem?", opts: ["255", "160", "256", "128"], ans: 0 },
      en: { q: "What is 0xFF in decimal?", opts: ["255", "160", "256", "128"], ans: 0 }
    }
  ];

  let quizIdx = 0;
  let quizOrder = [];
  let quizScore = 0;
  let quizStreak = 0;
  let quizAnswered = false;
  let quizCurrentShuffled = [];

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function nextQuizQuestion() {
    if (!quizOrder.length) quizOrder = shuffleArray(QUIZ_BANK.map((_, i) => i));
    quizIdx = quizOrder.pop();
    quizAnswered = false;
    const lang = NC.i18n ? NC.i18n.getLang() : "de";
    const item = QUIZ_BANK[quizIdx][lang] || QUIZ_BANK[quizIdx].de;
    quizCurrentShuffled = shuffleArray(item.opts.map((text, idx) => ({ text, isRight: idx === item.ans })));
    renderQuiz();
  }

  function renderQuiz() {
    const qEl = document.getElementById("quiz-q");
    const optsEl = document.getElementById("quiz-opts");
    const scoreEl = document.getElementById("quiz-score");
    if (!qEl || !optsEl) return;

    if (!quizCurrentShuffled.length) {
      nextQuizQuestion();
      return;
    }

    const lang = NC.i18n ? NC.i18n.getLang() : "de";
    const item = QUIZ_BANK[quizIdx][lang] || QUIZ_BANK[quizIdx].de;
    qEl.textContent = item.q;
    scoreEl.textContent = tr("quiz_score", {
      score: quizScore,
      streak: quizStreak,
      best: NC.state.meta.gameStats.quizBest
    });

    optsEl.textContent = "";
    quizCurrentShuffled.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt.text;
      btn.disabled = quizAnswered;
      if (quizAnswered && opt.isRight) btn.classList.add("correct");
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const fb = document.getElementById("quiz-feedback");
        if (opt.isRight) {
          btn.classList.add("correct");
          quizScore += 1;
          quizStreak += 1;
          if (quizScore > NC.state.meta.gameStats.quizBest) NC.state.meta.gameStats.quizBest = quizScore;
          addStars(2);
          if (fb) fb.textContent = tr("quiz_right");
          if (NC.audio) NC.audio.playGameTone(987, 0.12, NC.state.meta.volume);
        } else {
          btn.classList.add("wrong");
          quizStreak = 0;
          const rightObj = quizCurrentShuffled.find(x => x.isRight);
          if (fb) fb.textContent = tr("quiz_wrong", { ans: rightObj ? rightObj.text : "" });
          if (NC.audio) NC.audio.playGameTone(220, 0.14, NC.state.meta.volume);
        }
        NC.storage.save();
        renderQuiz();
      });
      optsEl.appendChild(btn);
    });
  }

  // ====================
  // #11 MUSTER-KNACKER (PROZEDURALES RÄTSEL)
  // ====================
  let currentPuzzle = null;
  let puzzleStreak = 0;

  function generatePuzzle() {
    const kind = Math.floor(Math.random() * 4);
    const isEn = NC.i18n && NC.i18n.getLang() === "en";

    if (kind === 0) {
      const start = 2 + Math.floor(Math.random() * 14);
      const step = 3 + Math.floor(Math.random() * 11);
      const seq = [0, 1, 2, 3].map(i => start + i * step);
      currentPuzzle = {
        prompt: `${isEn ? "Complete the sequence" : "Setze die Folge fort"}:  ${seq.join(", ")}, ?`,
        answer: String(start + 4 * step)
      };
    } else if (kind === 1) {
      const a = 1 + Math.floor(Math.random() * 6);
      const b = 2 + Math.floor(Math.random() * 7);
      const c = a + b, d = b + c, e = c + d;
      currentPuzzle = {
        prompt: `${isEn ? "Fibonacci-style sequence" : "Summen-Folge"}:  ${a}, ${b}, ${c}, ${d}, ?`,
        answer: String(e)
      };
    } else if (kind === 2) {
      const n = 9 + Math.floor(Math.random() * 54);
      currentPuzzle = {
        prompt: `${isEn ? "Binary to Decimal" : "Binär in Dezimal"}:  ${n.toString(2)}  =  ?`,
        answer: String(n)
      };
    } else {
      const n = 16 + Math.floor(Math.random() * 180);
      currentPuzzle = {
        prompt: `${isEn ? "Hexadecimal to Decimal" : "Hexadezimal in Dezimal"}:  0x${n.toString(16).toUpperCase()}  =  ?`,
        answer: String(n)
      };
    }

    const fb = document.getElementById("puzzle-feedback");
    if (fb) fb.textContent = "";
    const inp = document.getElementById("puzzle-input");
    if (inp) inp.value = "";
    renderPuzzle();
  }

  function renderPuzzle() {
    const q = document.getElementById("puzzle-q");
    const st = document.getElementById("puzzle-stats");
    if (!q) return;
    if (!currentPuzzle) generatePuzzle();
    q.textContent = currentPuzzle.prompt;
    if (st) st.textContent = tr("puzzle_stats", { solved: formatNumber(NC.state.meta.gameStats.puzzleSolved), streak: puzzleStreak });
  }

  function checkPuzzleAnswer() {
    const inp = document.getElementById("puzzle-input");
    const fb = document.getElementById("puzzle-feedback");
    if (!inp || !currentPuzzle) return;
    const val = inp.value.trim();
    if (!val) return;
    if (val === currentPuzzle.answer) {
      NC.state.meta.gameStats.puzzleSolved += 1;
      puzzleStreak += 1;
      addStars(2);
      if (fb) fb.textContent = tr("puzzle_ok");
      if (NC.audio) NC.audio.playGameTone(987, 0.12, NC.state.meta.volume);
      NC.storage.save();
      setTimeout(generatePuzzle, 650);
    } else {
      puzzleStreak = 0;
      if (fb) fb.textContent = tr("puzzle_no");
      if (NC.audio) NC.audio.playGameTone(220, 0.14, NC.state.meta.volume);
      renderPuzzle();
    }
  }

  // ====================
  // BINDING & LIFECYCLE
  // ====================
  function bindEvents() {
    const orb = document.getElementById("anomaly-orb");
    if (orb) orb.addEventListener("click", catchAnomaly);

    const sFire = document.getElementById("sniper-fire-btn");
    if (sFire) sFire.addEventListener("click", fireSniper);

    const rPad = document.getElementById("reflex-pad");
    if (rPad) rPad.addEventListener("click", clickReflexPad);

    const rhPlay = document.getElementById("rhythm-play-btn");
    if (rhPlay) rhPlay.addEventListener("click", startRhythmRound);
    const rhTap = document.getElementById("rhythm-tap-btn");
    if (rhTap) rhTap.addEventListener("click", tapRhythm);

    const qNext = document.getElementById("quiz-next-btn");
    if (qNext) qNext.addEventListener("click", () => {
      const fb = document.getElementById("quiz-feedback");
      if (fb) fb.textContent = "";
      nextQuizQuestion();
    });

    const pForm = document.getElementById("puzzle-form");
    if (pForm) pForm.addEventListener("submit", (e) => { e.preventDefault(); checkPuzzleAnswer(); });
    const pSkip = document.getElementById("puzzle-skip-btn");
    if (pSkip) pSkip.addEventListener("click", generatePuzzle);
  }

  function init() {
    bindEvents();
    nextQuizQuestion();
    generatePuzzle();
    renderAll();
  }

  function renderAll() {
    syncSniperLoop();
    renderReflexUI();
    renderRhythmUI();
    renderQuiz();
    renderPuzzle();
  }

  function onTick() {
    checkAnomalySpawn();
  }

  NC.games = {
    init,
    renderAll,
    onTick,
    syncSniperLoop,
    renderReflexUI,
    renderRhythmUI,
    renderQuiz,
    renderPuzzle,
    spawnAnomaly
  };
})(window.NeonChronos = window.NeonChronos || {});
