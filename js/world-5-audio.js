/* ==========================================================================
   NEON CHRONOS – Welt 5 (Paket 6): Klang, Rhythmus & Akustik (#41–#50)
   100 % Web Audio API Synthese – ZERO externe Audiodateien! DE/EN, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function getCtx() {
    return NC.audio ? NC.audio.ensureAudioContext() : null;
  }

  function volScale() {
    return Math.max(0.15, ((NC.state.meta.volume || 70) / 100));
  }

  function playTone(freq, dur = 0.14, type = "sine", gainVal = 0.12, delay = 0) {
    const ac = getCtx();
    if (!ac) return;
    const t = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gainVal * volScale(), t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.03);
  }

  function playDrum(kind) {
    const ac = getCtx();
    if (!ac) return;
    const t = ac.currentTime;
    const v = volScale();
    if (kind === "kick") {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(145, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      g.gain.setValueAtTime(0.26 * v, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.18);
    } else if (kind === "snare") {
      const len = Math.floor(ac.sampleRate * 0.12);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf; f.type = "highpass"; f.frequency.setValueAtTime(900, t);
      g.gain.setValueAtTime(0.16 * v, t);
      src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t);
    } else if (kind === "hat") {
      const len = Math.floor(ac.sampleRate * 0.05);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf; f.type = "highpass"; f.frequency.setValueAtTime(5200, t);
      g.gain.setValueAtTime(0.09 * v, t);
      src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t);
    } else {
      playTone(440, 0.14, "triangle", 0.11);
    }
  }

  function playBowlGong() {
    const ac = getCtx();
    if (!ac) return;
    const t = ac.currentTime;
    const v = volScale();
    // Klangschalen-Obertonspektrum
    [[220, 0.14, 3.6], [608, 0.07, 2.8], [1185, 0.035, 2.0], [1890, 0.015, 1.3]].forEach(([f, amp, dur]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp * v, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(t); o.stop(t + dur + 0.05);
    });
  }

  function playShipBellStrike(delay = 0) {
    playTone(880, 0.55, "sine", 0.11, delay);
    playTone(1765, 0.35, "sine", 0.05, delay);
    playTone(2630, 0.2, "triangle", 0.025, delay);
  }

  const MORSE = {
    A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",
    K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",
    U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",
    "0":"-----","1":".----","2":"..---","3":"...--","4":"....-",
    "5":".....","6":"-....","7":"--...","8":"---..","9":"----."
  };

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78"
    };
  }

  // ====================
  // REGISTRIERUNG WELT 5 (#41–#50)
  // ====================
  NC.ext.registerWorld([
    // #41 PRÄZISIONS-METRONOM (30–240 BPM)
    {
      id: "metronome",
      icon: "🎵",
      cat: "audio",
      world: 5,
      name: { de: "Präzisions-Metronom", en: "Precision Metronome" },
      desc: {
        de: "Visuelles & akustisches Web-Audio-Metronom (30–240 BPM) mit Taktarten & Tap-Tempo.",
        en: "Visual & Web Audio metronome (30–240 BPM) with time signatures & tap tempo."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._met = { running: false, timer: null, bpm: 100, beats: 4, step: 0, taps: [] };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "PRECISION METRONOME (30–240 BPM)" : "PRÄZISIONS-METRONOM (30–240 BPM)"}</div>
            <span class="radar-badge" id="met-bpm-lbl">100 BPM</span>
          </div>
          <div class="timer-center">
            <div id="met-leds" style="display:flex;gap:10px;justify-content:center;margin:6px 0"></div>
            <input type="range" id="met-slider" class="volume-slider" min="30" max="240" value="100" style="width:100%;max-width:440px">
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip met-sig" data-b="3">3/4</button>
              <button type="button" class="filter-chip met-sig active" data-b="4">4/4</button>
              <button type="button" class="filter-chip met-sig" data-b="5">5/4</button>
              <button type="button" class="filter-chip met-sig" data-b="7">7/8</button>
            </div>
            <div class="timer-controls">
              <button type="button" id="met-start" class="capsule-btn">▶ START</button>
              <button type="button" id="met-tap" class="capsule-btn secondary">TAP TEMPO</button>
            </div>
          </div>
        `;
        const renderLeds = (activeIdx = -1) => {
          const wrap = root.querySelector("#met-leds");
          wrap.textContent = "";
          for (let i = 0; i < root._met.beats; i++) {
            const d = document.createElement("div");
            const lit = i === activeIdx;
            const col = i === 0 ? "var(--gold)" : "var(--green)";
            d.style.cssText = `width:20px;height:20px;border-radius:50%;border:2px solid ${lit ? col : "var(--border)"};background:${lit ? col : "rgba(255,255,255,.06)"};box-shadow:${lit ? "0 0 14px " + col : "none"}`;
            wrap.appendChild(d);
          }
        };
        const stop = () => {
          clearInterval(root._met.timer); root._met.timer = null; root._met.running = false;
          root.querySelector("#met-start").textContent = "▶ START";
          renderLeds(-1);
        };
        const start = () => {
          stop();
          getCtx();
          root._met.running = true; root._met.step = 0;
          root.querySelector("#met-start").textContent = "■ STOP";
          const tick = () => {
            const idx = root._met.step % root._met.beats;
            playTone(idx === 0 ? 1100 : 760, 0.06, "triangle", idx === 0 ? 0.16 : 0.09);
            renderLeds(idx);
            root._met.step++;
          };
          tick();
          root._met.timer = setInterval(tick, Math.round(60000 / root._met.bpm));
        };
        root._stopMet = stop;
        root.querySelector("#met-start").addEventListener("click", () => root._met.running ? stop() : start());
        root.querySelector("#met-slider").addEventListener("input", (e) => {
          root._met.bpm = Number(e.target.value);
          root.querySelector("#met-bpm-lbl").textContent = `${root._met.bpm} BPM`;
          if (root._met.running) start();
        });
        root.querySelectorAll(".met-sig").forEach(b => b.addEventListener("click", () => {
          root._met.beats = Number(b.dataset.b);
          root.querySelectorAll(".met-sig").forEach(x => x.classList.toggle("active", x === b));
          renderLeds(-1);
        }));
        root.querySelector("#met-tap").addEventListener("click", () => {
          const now = performance.now();
          root._met.taps.push(now);
          if (root._met.taps.length > 5) root._met.taps.shift();
          if (root._met.taps.length >= 2) {
            const span = root._met.taps[root._met.taps.length - 1] - root._met.taps[0];
            const avg = span / (root._met.taps.length - 1);
            if (avg > 200 && avg < 2200) {
              root._met.bpm = Math.max(30, Math.min(240, Math.round(60000 / avg)));
              root.querySelector("#met-slider").value = String(root._met.bpm);
              root.querySelector("#met-bpm-lbl").textContent = `${root._met.bpm} BPM`;
              if (root._met.running) start();
            }
          }
        });
        renderLeds(-1);
      },
      onLeave(root) { if (root._stopMet) root._stopMet(); }
    },

    // #42 POLYRHYTHMUS-KREISE
    {
      id: "polyrhythm",
      icon: "◎",
      cat: "audio",
      world: 5,
      name: { de: "Polyrhythmus-Kreise", en: "Polyrhythm Circles" },
      desc: {
        de: "Zwei überlagerte Taktkreise (3:4, 4:5, 5:7), die visuell und akustisch faszinieren.",
        en: "Overlapping geometric rhythm orbits (3:4, 4:5, 5:7) pulsing with synthesized chimes."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._pr = { running: false, raf: null, a: 3, b: 4, lastA: -1, lastB: -1, startMs: 0 };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "POLYRHYTHM ORBIT GENERATOR" : "POLYRHYTHMUS-KREISE"}</div>
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip pr-sel active" data-a="3" data-b="4">3 : 4</button>
              <button type="button" class="filter-chip pr-sel" data-a="4" data-b="5">4 : 5</button>
              <button type="button" class="filter-chip pr-sel" data-a="5" data-b="7">5 : 7</button>
            </div>
          </div>
          <div class="timer-center">
            <canvas id="pr-cv" width="320" height="240" style="width:100%;max-width:320px;height:auto;border-radius:12px;border:1px solid var(--border);background:#030908"></canvas>
            <button type="button" id="pr-toggle" class="capsule-btn">▶ START</button>
          </div>
        `;
        const stop = () => {
          if (root._pr.raf) cancelAnimationFrame(root._pr.raf);
          root._pr.raf = null; root._pr.running = false;
          root.querySelector("#pr-toggle").textContent = "▶ START";
        };
        const loop = (ts) => {
          if (!root._pr.running) return;
          const cv = root.querySelector("#pr-cv");
          const c = cv.getContext("2d");
          const pal = getPalette();
          const elapsed = (ts - root._pr.startMs) / 2400; // 2.4s pro Takt
          const stepA = Math.floor(elapsed * root._pr.a);
          const stepB = Math.floor(elapsed * root._pr.b);
          if (stepA !== root._pr.lastA) { root._pr.lastA = stepA; playTone(392, 0.14, "triangle", 0.12); }
          if (stepB !== root._pr.lastB) { root._pr.lastB = stepB; playTone(587.33, 0.12, "sine", 0.11); }

          c.fillStyle = "#030908"; c.fillRect(0, 0, 320, 240);
          const drawRing = (r, mult, col) => {
            c.strokeStyle = col; c.globalAlpha = 0.28; c.lineWidth = 2;
            c.beginPath(); c.arc(160, 120, r, 0, Math.PI * 2); c.stroke();
            c.globalAlpha = 1;
            const ang = (elapsed * mult) * Math.PI * 2 - Math.PI / 2;
            c.fillStyle = col;
            c.beginPath(); c.arc(160 + Math.cos(ang) * r, 120 + Math.sin(ang) * r, 7, 0, Math.PI * 2); c.fill();
          };
          drawRing(90, root._pr.a, pal.green);
          drawRing(56, root._pr.b, pal.cyan);
          c.fillStyle = pal.gold;
          c.fillRect(159, 16, 2, 104);
          root._pr.raf = requestAnimationFrame(loop);
        };
        root._stopPr = stop;
        root.querySelector("#pr-toggle").addEventListener("click", () => {
          if (root._pr.running) { stop(); return; }
          getCtx();
          root._pr.running = true; root._pr.startMs = performance.now(); root._pr.lastA = -1; root._pr.lastB = -1;
          root.querySelector("#pr-toggle").textContent = "■ STOP";
          root._pr.raf = requestAnimationFrame(loop);
        });
        root.querySelectorAll(".pr-sel").forEach(b => b.addEventListener("click", () => {
          root._pr.a = Number(b.dataset.a); root._pr.b = Number(b.dataset.b);
          root.querySelectorAll(".pr-sel").forEach(x => x.classList.toggle("active", x === b));
        }));
      },
      onLeave(root) { if (root._stopPr) root._stopPr(); }
    },

    // #43 MORSE-ÜBERSETZER & SIGNAL-LAMPE
    {
      id: "morse_lamp",
      icon: "📡",
      cat: "audio",
      world: 5,
      name: { de: "Morse-Signal-Lampe", en: "Morse Code & Lamp" },
      desc: {
        de: "Wandelt Text oder deinen Zählerstand in blinkendes Licht & 680-Hz-Morse-Pieptöne um.",
        en: "Translates text or your live counter into flashing neon light & 680 Hz Morse tones."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._morseTimers = [];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "MORSE TRANSLATOR & SIGNAL LAMP" : "MORSE-ÜBERSETZER & SIGNAL-LAMPE"}</div></div>
          <div class="capsule-form">
            <input type="text" id="mr-in" class="capsule-input" maxlength="40" value="NEON CHRONOS">
            <button type="button" id="mr-use-cnt" class="capsule-btn secondary">${isEn ? "USE COUNTER" : "ZÄHLER"}</button>
            <button type="button" id="mr-play" class="capsule-btn">▶ MORSE</button>
          </div>
          <div class="timer-center">
            <div class="rhythm-lamp" id="mr-lamp">📡</div>
            <div class="numlab-val" id="mr-out" style="text-align:center;letter-spacing:2px">–</div>
          </div>
        `;
        const encode = (txt) => txt.toUpperCase().split("").map(ch => ch === " " ? "/" : (MORSE[ch] || "")).filter(Boolean).join(" ");
        const stop = () => {
          root._morseTimers.forEach(clearTimeout);
          root._morseTimers = [];
          const l = root.querySelector("#mr-lamp");
          if (l) l.classList.remove("lit");
        };
        const upd = () => { root.querySelector("#mr-out").textContent = encode(root.querySelector("#mr-in").value); };
        root._stopMorse = stop;
        root.querySelector("#mr-in").addEventListener("input", upd);
        root.querySelector("#mr-use-cnt").addEventListener("click", () => {
          root.querySelector("#mr-in").value = NC.state.count.toString();
          upd();
        });
        root.querySelector("#mr-play").addEventListener("click", () => {
          stop();
          getCtx();
          const code = encode(root.querySelector("#mr-in").value);
          const lamp = root.querySelector("#mr-lamp");
          let tMs = 0, unit = 90;
          for (const ch of code) {
            if (ch === "." || ch === "-") {
              const dur = ch === "-" ? unit * 3 : unit;
              const startAt = tMs;
              root._morseTimers.push(setTimeout(() => {
                lamp.classList.add("lit");
                playTone(680, dur / 1000, "sine", 0.12);
              }, startAt));
              root._morseTimers.push(setTimeout(() => lamp.classList.remove("lit"), startAt + dur));
              tMs += dur + unit;
            } else if (ch === " ") tMs += unit * 2;
            else if (ch === "/") tMs += unit * 4;
          }
        });
        upd();
      },
      onLeave(root) { if (root._stopMorse) root._stopMorse(); }
    },

    // #44 BINAURALE FOKUS-FREQUENZEN
    {
      id: "binaural_focus",
      icon: "🎧",
      cat: "audio",
      world: 5,
      name: { de: "Binaurale Frequenzen", en: "Binaural Focus Waves" },
      desc: {
        de: "Reine Stereo-Sinuswellen (Delta, Theta, Alpha, Beta) für Kopfhörer – 0 Audiodateien.",
        en: "Pure stereo sine wave binaural beats (Delta, Theta, Alpha, Beta) for headphones."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._bin = { active: false, nodes: [], diff: 10 };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "BINAURAL STEREO FOCUS WAVES (HEADPHONES)" : "BINAURALE FOKUS-FREQUENZEN (FÜR KOPFHÖRER)"}</div></div>
          <div class="timer-center">
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip bn-mode" data-d="2">Delta 2 Hz (${isEn ? "Calm" : "Ruhe"})</button>
              <button type="button" class="filter-chip bn-mode" data-d="6">Theta 6 Hz (${isEn ? "Creative" : "Kreativ"})</button>
              <button type="button" class="filter-chip bn-mode active" data-d="10">Alpha 10 Hz (${isEn ? "Focus" : "Fokus"})</button>
              <button type="button" class="filter-chip bn-mode" data-d="16">Beta 16 Hz (${isEn ? "Alert" : "Wach"})</button>
            </div>
            <button type="button" id="bn-toggle" class="capsule-btn">▶ ${isEn ? "START STEREO WAVE" : "STEREO-WELLE STARTEN"}</button>
            <p class="tg-desc" id="bn-info">200 Hz (L) · 210 Hz (R)</p>
          </div>
        `;
        const stop = () => {
          root._bin.nodes.forEach(n => { try { if (n.stop) n.stop(); n.disconnect(); } catch {} });
          root._bin.nodes = []; root._bin.active = false;
          root.querySelector("#bn-toggle").textContent = isEn ? "▶ START STEREO WAVE" : "▶ STEREO-WELLE STARTEN";
        };
        const start = () => {
          stop();
          const ac = getCtx();
          if (!ac) return;
          const base = 200, diff = root._bin.diff;
          const oL = ac.createOscillator(), oR = ac.createOscillator();
          const g = ac.createGain();
          const merger = ac.createChannelMerger(2);
          oL.frequency.value = base; oR.frequency.value = base + diff;
          g.gain.value = 0.055 * volScale();
          oL.connect(merger, 0, 0); oR.connect(merger, 0, 1);
          merger.connect(g); g.connect(ac.destination);
          oL.start(); oR.start();
          root._bin.nodes = [oL, oR, merger, g];
          root._bin.active = true;
          root.querySelector("#bn-toggle").textContent = "■ STOP";
          root.querySelector("#bn-info").textContent = `${base} Hz (L) · ${base + diff} Hz (R) · Δ ${diff} Hz`;
        };
        root._stopBin = stop;
        root.querySelector("#bn-toggle").addEventListener("click", () => root._bin.active ? stop() : start());
        root.querySelectorAll(".bn-mode").forEach(b => b.addEventListener("click", () => {
          root._bin.diff = Number(b.dataset.d);
          root.querySelectorAll(".bn-mode").forEach(x => x.classList.toggle("active", x === b));
          root.querySelector("#bn-info").textContent = `200 Hz (L) · ${200 + root._bin.diff} Hz (R) · Δ ${root._bin.diff} Hz`;
          if (root._bin.active) start();
        }));
      },
      onLeave(root) { if (root._stopBin) root._stopBin(); }
    },

    // #45 8-STEP NEON-SEQUENCER
    {
      id: "step_sequencer",
      icon: "🎛",
      cat: "audio",
      world: 5,
      name: { de: "Neon-Sequencer", en: "Neon Beat Sequencer" },
      desc: {
        de: "4-Spur Web-Audio Drum- & Synth-Sequencer direkt im Browser – komplett ohne Samples.",
        en: "4-track Web Audio drum & synth step sequencer in your browser – zero sample files."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const tracks = [
          { id: "kick",  lbl: "KICK",  pat: [1,0,0,0,1,0,0,0] },
          { id: "snare", lbl: "SNARE", pat: [0,0,1,0,0,0,1,0] },
          { id: "hat",   lbl: "HIHAT", pat: [1,1,1,1,1,1,1,1] },
          { id: "synth", lbl: "SYNTH", pat: [1,0,0,1,0,1,0,0] }
        ];
        root._seq = { tracks, running: false, timer: null, step: 0 };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "NEON STEP SEQUENCER (100% SYNTH)" : "NEON-SEQUENCER (4 SPUREN · 100 % SYNTH)"}</div>
            <button type="button" id="sq-toggle" class="capsule-btn">▶ PLAY</button>
          </div>
          <div id="sq-grid" style="display:flex;flex-direction:column;gap:6px"></div>
        `;
        const render = (curStep = -1) => {
          const g = root.querySelector("#sq-grid");
          g.textContent = "";
          tracks.forEach((tr) => {
            const row = document.createElement("div");
            row.style.cssText = "display:grid;grid-template-columns:64px repeat(8,1fr);gap:5px;align-items:center";
            const lbl = document.createElement("span");
            lbl.style.cssText = "font-size:10px;font-weight:800;color:var(--gold)";
            lbl.textContent = tr.lbl;
            row.appendChild(lbl);
            tr.pat.forEach((on, i) => {
              const btn = document.createElement("button");
              btn.type = "button";
              const isCur = i === curStep;
              btn.style.cssText = `height:30px;border-radius:7px;cursor:pointer;border:1px solid ${isCur ? "var(--gold)" : (on ? "var(--green)" : "var(--border)")};background:${on ? "rgba(var(--green-rgb),.32)" : "rgba(0,0,0,.3)"};box-shadow:${isCur ? "0 0 12px var(--gold)" : "none"}`;
              btn.addEventListener("click", () => { tr.pat[i] ^= 1; render(curStep); });
              row.appendChild(btn);
            });
            g.appendChild(row);
          });
        };
        const stop = () => {
          clearInterval(root._seq.timer); root._seq.timer = null; root._seq.running = false;
          root.querySelector("#sq-toggle").textContent = "▶ PLAY";
          render(-1);
        };
        root._stopSeq = stop;
        root.querySelector("#sq-toggle").addEventListener("click", () => {
          if (root._seq.running) { stop(); return; }
          getCtx();
          root._seq.running = true; root._seq.step = 0;
          root.querySelector("#sq-toggle").textContent = "■ STOP";
          const notes = [261.6, 329.6, 392, 440, 523.2, 392, 329.6, 293.7];
          const tick = () => {
            const s = root._seq.step % 8;
            if (tracks[0].pat[s]) playDrum("kick");
            if (tracks[1].pat[s]) playDrum("snare");
            if (tracks[2].pat[s]) playDrum("hat");
            if (tracks[3].pat[s]) playTone(notes[s], 0.16, "triangle", 0.1);
            render(s);
            root._seq.step++;
          };
          tick();
          root._seq.timer = setInterval(tick, 220);
        });
        render(-1);
      },
      onLeave(root) { if (root._stopSeq) root._stopSeq(); }
    },

    // #46 KLANGSCHALEN-MEDITATIONSGONG
    {
      id: "singing_bowl",
      icon: "🔔",
      cat: "audio",
      world: 5,
      name: { de: "Klangschalen-Gong", en: "Meditation Singing Bowl" },
      desc: {
        de: "Synthetisierte Oberton-Klangschale auf Knopfdruck oder automatisch alle 1 / 5 / 10 Min.",
        en: "Synthesized harmonic singing bowl on demand or on an automatic 1 / 5 / 10 min interval."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._bowl = { intervalMin: 0, remSec: 0 };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "HARMONIC MEDITATION SINGING BOWL" : "KLANGSCHALEN-MEDITATIONSGONG"}</div></div>
          <div class="timer-center">
            <button type="button" id="bw-strike" class="capsule-btn tg-action">🔔 ${isEn ? "STRIKE SINGING BOWL" : "KLANGSCHALE ANSCHLAGEN"}</button>
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip bw-iv active" data-m="0">${isEn ? "Manual" : "Manuell"}</button>
              <button type="button" class="filter-chip bw-iv" data-m="1">1 Min.</button>
              <button type="button" class="filter-chip bw-iv" data-m="5">5 Min.</button>
              <button type="button" class="filter-chip bw-iv" data-m="10">10 Min.</button>
            </div>
            <div class="modal-msg" id="bw-rem">–</div>
          </div>
        `;
        root.querySelector("#bw-strike").addEventListener("click", () => {
          playBowlGong();
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 22 });
        });
        root.querySelectorAll(".bw-iv").forEach(b => b.addEventListener("click", () => {
          root._bowl.intervalMin = Number(b.dataset.m);
          root._bowl.remSec = root._bowl.intervalMin * 60;
          root.querySelectorAll(".bw-iv").forEach(x => x.classList.toggle("active", x === b));
          root.querySelector("#bw-rem").textContent = root._bowl.intervalMin ? `${root._bowl.remSec} s` : "–";
        }));
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._bowl || !root._bowl.intervalMin) return;
        root._bowl.remSec--;
        if (root._bowl.remSec <= 0) {
          playBowlGong();
          root._bowl.remSec = root._bowl.intervalMin * 60;
        }
        const r = root.querySelector("#bw-rem");
        if (r) r.textContent = `${ctx.lang() === "en" ? "Next gong in" : "Nächster Gong in"} ${ctx.fmtDur(BigInt(root._bowl.remSec))}`;
      }
    },

    // #47 FREQUENZ- & TONHÖHEN-LABOR
    {
      id: "freq_lab",
      icon: "〰",
      cat: "audio",
      world: 5,
      name: { de: "Frequenz- & Ton-Labor", en: "Frequency & Pitch Lab" },
      desc: {
        de: "Rechnet Periodendauer in Hertz (Hz) & Notennamen um – inkl. Testton-Generator.",
        en: "Converts wave period to Hertz (Hz) & musical note names with live test-tone generator."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "FREQUENCY & WAVE PERIOD LAB" : "FREQUENZ- & PERIODENDAUER-LABOR"}</div></div>
          <div class="timer-center">
            <div class="tg-display" id="fl-hz" style="font-size:32px">440 Hz · A4</div>
            <input type="range" id="fl-slider" class="volume-slider" min="110" max="1760" value="440" style="width:100%;max-width:460px">
            <div class="modal-msg" id="fl-period">T = 2.273 ms</div>
            <div class="timer-controls">
              <button type="button" id="fl-play-sin" class="capsule-btn">▶ ${isEn ? "SINE" : "SINUS"}</button>
              <button type="button" id="fl-play-tri" class="capsule-btn secondary">${isEn ? "TRIANGLE" : "DREIECK"}</button>
              <button type="button" id="fl-play-saw" class="capsule-btn secondary">${isEn ? "SAWTOOTH" : "SÄGEZAHN"}</button>
            </div>
          </div>
        `;
        const notes = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
        const upd = () => {
          const hz = Number(root.querySelector("#fl-slider").value);
          const midi = Math.round(69 + 12 * Math.log2(hz / 440));
          const name = notes[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);
          root.querySelector("#fl-hz").textContent = `${hz} Hz · ${name}`;
          root.querySelector("#fl-period").textContent = `${isEn ? "Period" : "Periodendauer"} T = ${(1000 / hz).toFixed(3)} ms`;
        };
        root.querySelector("#fl-slider").addEventListener("input", upd);
        root.querySelector("#fl-play-sin").addEventListener("click", () => playTone(Number(root.querySelector("#fl-slider").value), 0.5, "sine", 0.14));
        root.querySelector("#fl-play-tri").addEventListener("click", () => playTone(Number(root.querySelector("#fl-slider").value), 0.5, "triangle", 0.14));
        root.querySelector("#fl-play-saw").addEventListener("click", () => playTone(Number(root.querySelector("#fl-slider").value), 0.45, "sawtooth", 0.08));
        upd();
      }
    },

    // #48 VORTRAGS- & REDE-TAKTGEBER
    {
      id: "speech_pacer",
      icon: "🎙",
      cat: "audio",
      world: 5,
      name: { de: "Rede- & Video-Taktgeber", en: "Speech & Video Pacer" },
      desc: {
        de: "Visueller Wort-Taktgeber (90–180 Wörter/Min.) für entspannte Vorträge & YouTube-Videos.",
        en: "Visual word-pace monitor (90–180 WPM) for calm presentations & video recordings."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._sp = { running: false, sec: 0 };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "SPEECH & PRESENTATION PACER" : "VORTRAGS- & YOUTUBE-REDE-TAKTGEBER"}</div>
            <span class="radar-badge" id="sp-wpm-lbl">130 WPM</span>
          </div>
          <div class="timer-center">
            <input type="range" id="sp-wpm" class="volume-slider" min="90" max="180" step="5" value="130" style="width:100%;max-width:440px">
            <div class="yc-pair" style="width:100%">
              <div class="yc-card"><div class="yc-kicker">${isEn ? "ELAPSED TIME" : "SPRECHZEIT"}</div><div class="yc-big" id="sp-time">00:00</div></div>
              <div class="yc-card highlight"><div class="yc-kicker">${isEn ? "TARGET WORDS" : "SOLL-WÖRTER"}</div><div class="yc-big" id="sp-words">0</div></div>
            </div>
            <div class="timer-controls">
              <button type="button" id="sp-toggle" class="capsule-btn">▶ START</button>
              <button type="button" id="sp-reset" class="capsule-btn secondary">↺ RESET</button>
            </div>
          </div>
        `;
        const render = () => {
          const wpm = Number(root.querySelector("#sp-wpm").value);
          root.querySelector("#sp-wpm-lbl").textContent = `${wpm} WPM`;
          const m = Math.floor(root._sp.sec / 60), s = root._sp.sec % 60;
          root.querySelector("#sp-time").textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
          root.querySelector("#sp-words").textContent = ctx.fmtNum(Math.round((root._sp.sec / 60) * wpm));
        };
        root._renderSp = render;
        root.querySelector("#sp-wpm").addEventListener("input", render);
        root.querySelector("#sp-toggle").addEventListener("click", (e) => {
          root._sp.running = !root._sp.running;
          e.target.textContent = root._sp.running ? "⏸ PAUSE" : "▶ START";
        });
        root.querySelector("#sp-reset").addEventListener("click", () => {
          root._sp.running = false; root._sp.sec = 0;
          root.querySelector("#sp-toggle").textContent = "▶ START";
          render();
        });
        render();
      },
      update(root, ctx, isLive) {
        if (isLive && root._sp && root._sp.running) {
          root._sp.sec++;
          root._renderSp();
        }
      }
    },

    // #49 HISTORISCHE SCHIFFSUHR (GLASEN)
    {
      id: "ships_bells",
      icon: "⚓",
      cat: "audio",
      world: 5,
      name: { de: "Schiffsuhr (Glasen)", en: "Ship's Bell Clock" },
      desc: {
        de: "Traditionelle Seemannsuhr: aktuelle Wache & 1–8 Glasen-Glockenschläge per Web Audio.",
        en: "Traditional maritime watch & 1–8 ship's bells synthesized live via Web Audio."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "MARITIME SHIP'S BELL CLOCK (WATCHES)" : "HISTORISCHE SCHIFFSUHR · WACHEN & GLASEN"}</div></div>
          <div class="yc-pair" style="margin-bottom:10px">
            <div class="yc-card highlight">
              <div class="yc-kicker">${isEn ? "CURRENT WATCH" : "AKTUELLE WACHE"}</div>
              <div class="yc-big" id="sb-watch" style="font-size:clamp(16px,2.4vw,24px)">–</div>
            </div>
            <div class="yc-card">
              <div class="yc-kicker">${isEn ? "BELLS" : "GLASEN"}</div>
              <div class="yc-big" id="sb-bells">–</div>
            </div>
          </div>
          <button type="button" id="sb-ring" class="capsule-btn">🔔 ${isEn ? "RING CURRENT BELLS" : "AKTUELLE GLASEN SCHLAGEN"}</button>
        `;
        root.querySelector("#sb-ring").addEventListener("click", () => {
          getCtx();
          const bells = Number(root.dataset.bells) || 1;
          let delay = 0;
          for (let i = 1; i <= bells; i++) {
            playShipBellStrike(delay);
            delay += (i % 2 === 1) ? 0.34 : 0.72; // Historische Doppelschläge!
          }
        });
      },
      update(root, ctx) {
        const wEl = root.querySelector("#sb-watch");
        if (!wEl) return;
        const isEn = ctx.lang() === "en";
        const now = new Date();
        const h = now.getHours(), m = now.getMinutes();
        const watchesDe = ["Hundewache (00–04)", "Morgenwache (04–08)", "Vormittagswache (08–12)", "Nachmittagswache (12–16)", "Plattfußwache (16–20)", "Abendwache (20–24)"];
        const watchesEn = ["Middle Watch (00–04)", "Morning Watch (04–08)", "Forenoon Watch (08–12)", "Afternoon Watch (12–16)", "Dog Watch (16–20)", "First Watch (20–24)"];
        const wIdx = Math.floor(h / 4);
        const halfHours = ((h % 4) * 2) + (m >= 30 ? 1 : 0);
        const bells = halfHours === 0 ? 8 : halfHours;
        root.dataset.bells = String(bells);
        wEl.textContent = (isEn ? watchesEn : watchesDe)[wIdx];
        root.querySelector("#sb-bells").textContent = `${bells} ${isEn ? (bells === 1 ? "Bell" : "Bells") : "Glasen"} ${"🔔".repeat(Math.min(4, Math.ceil(bells / 2)))}`;
      }
    },

    // #50 ZUFALLS-AKKORD-ORAKEL
    {
      id: "chord_oracle",
      icon: "🎹",
      cat: "audio",
      world: 5,
      name: { de: "Sekunden-Akkord-Orakel", en: "Second Chord Oracle" },
      desc: {
        de: "Erzeugt aus deiner aktuellen Sekundenzahl einen warmen Synth-Akkord inkl. Notennamen.",
        en: "Generates a lush harmonic synth chord from your exact second & displays the notes."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "HARMONIC CHORD ORACLE (SYNTH PAD)" : "SEKUNDEN-AKKORD-ORAKEL (POLY-SYNTH)"}</div></div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker" id="co-sec">–</div>
            <div class="yc-big" id="co-name">C Maj7</div>
            <div class="mod-card-desc" id="co-notes" style="margin-top:6px;color:var(--cyan)">C4 · E4 · G4 · B4</div>
          </div>
          <button type="button" id="co-play" class="capsule-btn">▶ ${isEn ? "PLAY CHORD OF THIS SECOND" : "AKKORD DIESER SEKUNDE SPIELEN"}</button>
        `;
        root.querySelector("#co-play").addEventListener("click", () => {
          const freqs = (root._curFreqs || [261.63, 329.63, 392.0, 493.88]);
          getCtx();
          freqs.forEach((f, idx) => playTone(f, 1.4, idx === 0 ? "triangle" : "sine", 0.08, idx * 0.05));
        });
      },
      update(root, ctx) {
        const nm = root.querySelector("#co-name");
        if (!nm) return;
        const roots = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
        const types = [
          { n: "Maj7", iv: [0, 4, 7, 11] },
          { n: "m7",   iv: [0, 3, 7, 10] },
          { n: "Sus4", iv: [0, 5, 7, 12] },
          { n: "Add9", iv: [0, 4, 7, 14] },
          { n: "m9",   iv: [0, 3, 7, 14] }
        ];
        const sec = Number(NC.state.count % 100000n);
        const rIdx = sec % 12;
        const tObj = types[Math.floor(sec / 12) % types.length];
        const baseMidi = 60 + rIdx;
        root._curFreqs = tObj.iv.map(semi => 440 * Math.pow(2, (baseMidi + semi - 69) / 12));
        const noteNames = tObj.iv.map(semi => {
          const m = baseMidi + semi;
          return roots[m % 12] + (Math.floor(m / 12) - 1);
        });
        root.querySelector("#co-sec").textContent = `#${ctx.fmtNum(NC.state.count)}`;
        nm.textContent = `${roots[rIdx]} ${tObj.n}`;
        root.querySelector("#co-notes").textContent = noteNames.join("  ·  ");
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
