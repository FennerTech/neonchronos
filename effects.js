/* ==========================================================================
   NEON CHRONOS – Canvas-Partikel, Schockwellen & 4 Hintergrund-Animationen
   ========================================================================== */
(function (NC) {
  "use strict";

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let particles = [];
  let rings = [];
  let stars = [];
  let matrixDrops = [];
  let fireflies = [];
  let bgMode = "none"; // "none" | "stars" | "matrix" | "waves" | "aurora" | "fireflies" | "grid"
  let snowActive = false;
  let snowflakes = [];

  function initCanvas() {
    if (canvas) return;
    canvas = document.getElementById("fx-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
  }

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (bgMode === "stars") seedStars();
    if (bgMode === "matrix") seedMatrix();
    if (bgMode === "fireflies") seedFireflies();
    if (snowActive) seedSnow();
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78"
    };
  }

  function seedStars() {
    const count = Math.min(90, Math.max(40, Math.floor((window.innerWidth * window.innerHeight) / 20000)));
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.7 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.06 - Math.random() * 0.2,
        a: 0.18 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function seedMatrix() {
    const cols = Math.min(55, Math.max(18, Math.floor(window.innerWidth / 28)));
    matrixDrops = [];
    for (let i = 0; i < cols; i++) {
      matrixDrops.push({
        x: (i + 0.5) * (window.innerWidth / cols),
        y: Math.random() * window.innerHeight,
        speed: 0.7 + Math.random() * 1.4,
        char: String(Math.floor(Math.random() * 10))
      });
    }
  }

  function seedFireflies() {
    const count = Math.min(55, Math.max(22, Math.floor((window.innerWidth * window.innerHeight) / 34000)));
    fireflies = [];
    for (let i = 0; i < count; i++) {
      fireflies.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.6 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        warm: i % 2 === 0
      });
    }
  }

  function seedSnow() {
    snowflakes = [];
    for (let i = 0; i < 34; i++) {
      snowflakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2,
        vy: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function setBackgroundMode(mode) {
    initCanvas();
    const allow = !reducedMotionQuery.matches && mode !== "none";
    bgMode = allow ? mode : "none";
    if (bgMode === "stars") seedStars();
    else if (bgMode === "matrix") seedMatrix();
    else if (bgMode === "fireflies") seedFireflies();

    if (bgMode !== "none" || snowActive) {
      ensureLoop();
    } else if (!particles.length && !rings.length && ctx && canvas) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function setSeasonalSnow(enabled) {
    initCanvas();
    snowActive = Boolean(enabled) && !reducedMotionQuery.matches;
    if (snowActive) {
      seedSnow();
      ensureLoop();
    }
  }

  function setStarfield(enabled) {
    if (!enabled) {
      setBackgroundMode(NC.state && NC.state.meta.bgDesktop ? NC.state.meta.bgAnim : "none");
      return;
    }
    const mode = (NC.state && NC.state.meta.bgAnim && NC.state.meta.bgAnim !== "none")
      ? NC.state.meta.bgAnim
      : "stars";
    setBackgroundMode(mode);
  }

  function triggerBurst(options = {}) {
    if (reducedMotionQuery.matches) return;
    if (!NC.state.meta.effectsEnabled) return;
    initCanvas();
    if (!ctx) return;

    const colors = getThemeColors();
    const palette = options.gold
      ? [colors.gold, colors.green, "#ffffff"]
      : [colors.green, colors.cyan, colors.gold];

    let cx = window.innerWidth / 2;
    let cy = window.innerHeight * 0.36;
    const counterBox = document.getElementById("counter-box");
    if (counterBox) {
      const rect = counterBox.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        cx = rect.left + rect.width / 2;
        cy = rect.top + rect.height / 2;
      }
    }

    const amount = options.amount || 42;
    const pStyle = (NC.state && NC.state.meta && NC.state.meta.shopPrefs && NC.state.meta.shopPrefs.particleStyle) || "default";
    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = 1.8 + Math.random() * 5.2;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.7,
        size: 1.6 + Math.random() * 2.8,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.014,
        color: palette[i % palette.length],
        shape: pStyle,
        rot: Math.random() * Math.PI * 2
      });
    }

    rings.push({
      x: cx, y: cy, r: 18,
      maxR: Math.min(window.innerWidth, 480) * 0.52,
      alpha: 0.65,
      color: options.gold ? colors.gold : colors.green
    });

    ensureLoop();
  }

  function ensureLoop() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(step);
  }

  function step(ts) {
    if (!ctx || !canvas) {
      rafId = null;
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    const colors = getThemeColors();

    // 1. Hintergrund-Animationen (#21)
    if (bgMode === "stars" && stars.length) {
      for (const s of stars) {
        s.x += s.vx; s.y += s.vy;
        if (s.y < -4) s.y = h + 4;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
        const twinkle = 0.65 + 0.35 * Math.sin((ts || 0) * 0.0014 + s.phase);
        ctx.globalAlpha = s.a * twinkle;
        ctx.fillStyle = colors.cyan;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (bgMode === "matrix" && matrixDrops.length) {
      ctx.font = "700 13px Consolas, monospace";
      ctx.fillStyle = colors.green;
      for (const d of matrixDrops) {
        d.y += d.speed;
        if (Math.random() < 0.03) d.char = String(Math.floor(Math.random() * 10));
        if (d.y > h + 20) d.y = -14;
        ctx.globalAlpha = 0.18;
        ctx.fillText(d.char, d.x, d.y);
        ctx.globalAlpha = 0.07;
        ctx.fillText(d.char, d.x, d.y - 16);
      }
    } else if (bgMode === "waves") {
      const t = (ts || 0) * 0.0008;
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        ctx.globalAlpha = 0.09 + wIdx * 0.03;
        ctx.strokeStyle = wIdx % 2 === 0 ? colors.green : colors.cyan;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const baseY = h * (0.28 + wIdx * 0.24);
        for (let x = 0; x <= w; x += 24) {
          const y = baseY + Math.sin(x * 0.006 + t + wIdx * 1.4) * 28;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (bgMode === "aurora") {
      const t = (ts || 0) * 0.00045;
      const bands = [
        { y: h * 0.22, col: colors.green, amp: 44, phase: 0 },
        { y: h * 0.34, col: colors.cyan,  amp: 52, phase: 2.1 },
        { y: h * 0.28, col: "#b388ff",    amp: 36, phase: 4.2 }
      ];
      for (const b of bands) {
        const grad = ctx.createLinearGradient(0, b.y - 70, 0, b.y + 90);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, b.col);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, b.y + 90);
        for (let x = 0; x <= w; x += 32) {
          const yy = b.y + Math.sin(x * 0.0038 + t + b.phase) * b.amp + Math.cos(x * 0.002 - t * 0.8) * 18;
          ctx.lineTo(x, yy - 55);
        }
        ctx.lineTo(w, b.y + 90);
        ctx.closePath();
        ctx.fill();
      }
    } else if (bgMode === "fireflies" && fireflies.length) {
      const t = (ts || 0) * 0.0022;
      for (const f of fireflies) {
        f.x += f.vx + Math.sin(t * 0.5 + f.phase) * 0.18;
        f.y += f.vy + Math.cos(t * 0.4 + f.phase) * 0.14;
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;
        if (f.y < -10) f.y = h + 10;
        if (f.y > h + 10) f.y = -10;
        const glow = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t + f.phase));
        const col = f.warm ? colors.gold : colors.cyan;
        ctx.globalAlpha = glow * 0.24;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = glow * 0.72;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (bgMode === "grid") {
      const horizonY = h * 0.54;
      const offset = ((ts || 0) * 0.04) % 40;
      ctx.strokeStyle = colors.cyan;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 12; i++) {
        const prog = (i * 40 + offset) / 520;
        const y = horizonY + Math.pow(prog, 1.9) * (h - horizonY);
        ctx.globalAlpha = 0.05 + prog * 0.14;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      const cols = 12;
      ctx.strokeStyle = colors.green;
      ctx.globalAlpha = 0.1;
      for (let c = -cols; c <= cols; c++) {
        ctx.beginPath();
        ctx.moveTo(w / 2 + c * 28, horizonY);
        ctx.lineTo(w / 2 + c * 150, h);
        ctx.stroke();
      }
    }

    // 2. Dezenter Winter-Schnee im Dezember (#4)
    if (snowActive && snowflakes.length) {
      ctx.fillStyle = "#e8f6ff";
      for (const f of snowflakes) {
        f.y += f.vy;
        f.x += Math.sin((ts || 0) * 0.001 + f.phase) * 0.35;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Schockwellen-Ringe
    for (let i = rings.length - 1; i >= 0; i--) {
      const ring = rings[i];
      ring.r += (ring.maxR - ring.r) * 0.09 + 2.2;
      ring.alpha -= 0.022;
      if (ring.alpha <= 0.01 || ring.r >= ring.maxR) {
        rings.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = ring.alpha;
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 4. Partikel (inkl. Shop-Partikelformen: Sterne, Feuerwerk-Ringe, Eis-Kristalle)
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.975;
      p.vy = p.vy * 0.975 + 0.045;
      p.alpha -= p.decay;
      if (p.alpha <= 0.01) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.alpha;
      if (p.shape === "stars") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const spikes = 5, outerR = p.size * 2.1, innerR = p.size * 0.9;
        for (let s = 0; s < spikes * 2; s++) {
          const rad = s % 2 === 0 ? outerR : innerR;
          const ang = (p.rot || 0) + (Math.PI * s) / spikes;
          const px = p.x + Math.cos(ang) * rad;
          const py = p.y + Math.sin(ang) * rad;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.shape === "rings") {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (2.6 - p.alpha * 1.4), 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.shape === "snow") {
        ctx.strokeStyle = "#e8f8ff";
        ctx.lineWidth = 1.3;
        const r = p.size * 2;
        for (let a = 0; a < 3; a++) {
          const ang = (p.rot || 0) + (Math.PI * a) / 3;
          ctx.beginPath();
          ctx.moveTo(p.x - Math.cos(ang) * r, p.y - Math.sin(ang) * r);
          ctx.lineTo(p.x + Math.cos(ang) * r, p.y + Math.sin(ang) * r);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    if (bgMode !== "none" || snowActive || particles.length || rings.length) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  NC.effects = {
    initCanvas,
    triggerBurst,
    setStarfield,
    setBackgroundMode,
    setSeasonalSnow
  };
})(window.NeonChronos = window.NeonChronos || {});
