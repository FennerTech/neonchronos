/* ==========================================================================
   NEON CHRONOS – Canvas-Partikel-Effekte, Schockwellen & Fokus-Sternenfeld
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
  let starfieldActive = false;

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
    if (starfieldActive) seedStars();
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

  function setStarfield(enabled) {
    initCanvas();
    const allow = Boolean(enabled) && !reducedMotionQuery.matches;
    starfieldActive = allow;
    if (allow) {
      seedStars();
      ensureLoop();
    } else {
      stars = [];
      if (!particles.length && !rings.length && ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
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

    // Mittelpunkt standardmäßig über dem Zähler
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
    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = 1.8 + Math.random() * 5.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.7,
        size: 1.6 + Math.random() * 2.8,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.014,
        color: palette[i % palette.length]
      });
    }

    rings.push({
      x: cx,
      y: cy,
      r: 18,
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

    // 1. Fokus-Sternenfeld
    if (starfieldActive && stars.length) {
      const colors = getThemeColors();
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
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
    }

    // 2. Schockwellen-Ringe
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

    // 3. Partikel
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
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;

    if (starfieldActive || particles.length || rings.length) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  NC.effects = {
    initCanvas,
    triggerBurst,
    setStarfield
  };
})(window.NeonChronos = window.NeonChronos || {});
