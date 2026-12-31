/* ==========================================================================
   NEON CHRONOS – Welt 6 (Paket 7): 10 neue Zeit- & Zahlen-Minispiele (#51–#60)
   100 % lokal, DE/EN, 0 Audiodateien, Highscores im localStorage.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function addStars(n) {
    NC.state.meta.challenges.stars = (NC.state.meta.challenges.stars || 0) + n;
    NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    if (NC.plus) NC.plus.renderShop();
  }

  function tone(freq, dur = 0.1) {
    if (NC.audio) NC.audio.playGameTone(freq, dur, NC.state.meta.volume);
  }

  function isPrimeSmall(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
  }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78"
    };
  }

  // ====================
  // REGISTRIERUNG WELT 6 (#51–#60)
  // ====================
  NC.ext.registerWorld([
    // #51 60-SEKUNDEN-KOPFRECHEN-SPRINT
    {
      id: "math_sprint",
      icon: "⚡",
      cat: "play",
      world: 6,
      name: { de: "60s-Kopfrechen-Sprint", en: "60s Math Sprint" },
      desc: {
        de: "Wie viele Mathe-Aufgaben löst du in exakt 60 Sekunden? Mit Rekord & Sternen!",
        en: "How many mental math problems can you solve in 60 seconds? With high score & stars!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ best: 0 });
        root._ms = { running: false, left: 60, score: 0, ans: 0 };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "60-SECOND MENTAL MATH SPRINT" : "60-SEKUNDEN-KOPFRECHEN-SPRINT"}</div>
            <span class="modal-msg" id="ms-best">${isEn ? "Best" : "Rekord"}: ${store.best}</span>
          </div>
          <div class="tg-panel">
            <div class="drawer-row" style="justify-content:center">
              <span class="radar-badge" id="ms-time">60 s</span>
              <span class="radar-badge" id="ms-score">${isEn ? "Score" : "Punkte"}: 0</span>
            </div>
            <div class="tg-display" id="ms-q" style="font-size:32px">${isEn ? "READY?" : "BEREIT?"}</div>
            <form id="ms-form" class="capsule-form" style="width:100%;max-width:340px;margin-bottom:0">
              <input type="number" id="ms-in" class="capsule-input" disabled placeholder="= ?">
              <button type="submit" id="ms-ok" class="capsule-btn" disabled>OK</button>
            </form>
            <button type="button" id="ms-start" class="capsule-btn">▶ ${isEn ? "START 60s SPRINT" : "60-SEK.-SPRINT STARTEN"}</button>
          </div>
        `;
        const nextQ = () => {
          const op = ["+","-","×"][Math.floor(Math.random() * 3)];
          let a, b, ans;
          if (op === "×") { a = 2 + Math.floor(Math.random() * 11); b = 2 + Math.floor(Math.random() * 11); ans = a * b; }
          else if (op === "+") { a = 8 + Math.floor(Math.random() * 45); b = 5 + Math.floor(Math.random() * 45); ans = a + b; }
          else { a = 20 + Math.floor(Math.random() * 60); b = 5 + Math.floor(Math.random() * a); ans = a - b; }
          root._ms.ans = ans;
          root.querySelector("#ms-q").textContent = `${a} ${op} ${b} = ?`;
          const inp = root.querySelector("#ms-in");
          inp.value = ""; inp.focus();
        };
        root.querySelector("#ms-start").addEventListener("click", () => {
          root._ms = { running: true, left: 60, score: 0, ans: 0 };
          root.querySelector("#ms-in").disabled = false;
          root.querySelector("#ms-ok").disabled = false;
          root.querySelector("#ms-score").textContent = `${isEn ? "Score" : "Punkte"}: 0`;
          root.querySelector("#ms-time").textContent = "60 s";
          nextQ();
        });
        root.querySelector("#ms-form").addEventListener("submit", (e) => {
          e.preventDefault();
          if (!root._ms.running) return;
          const v = Number(root.querySelector("#ms-in").value);
          if (v === root._ms.ans) {
            root._ms.score++;
            tone(880, 0.07);
            root.querySelector("#ms-score").textContent = `${isEn ? "Score" : "Punkte"}: ${root._ms.score}`;
            nextQ();
          } else {
            tone(220, 0.1);
            root.querySelector("#ms-in").select();
          }
        });
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._ms || !root._ms.running) return;
        const isEn = ctx.lang() === "en";
        root._ms.left--;
        root.querySelector("#ms-time").textContent = `${root._ms.left} s`;
        if (root._ms.left <= 0) {
          root._ms.running = false;
          root.querySelector("#ms-in").disabled = true;
          root.querySelector("#ms-ok").disabled = true;
          const store = ctx.getStore({ best: 0 });
          if (root._ms.score > store.best) { store.best = root._ms.score; ctx.save(); }
          root.querySelector("#ms-best").textContent = `${isEn ? "Best" : "Rekord"}: ${store.best}`;
          const stars = root._ms.score >= 15 ? 3 : (root._ms.score >= 8 ? 1 : 0);
          if (stars) addStars(stars);
          root.querySelector("#ms-q").textContent = `${isEn ? "TIME'S UP!" : "ZEIT UM!"} (${root._ms.score}${stars ? ` · +${stars} ★` : ""})`;
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
        }
      }
    },

    // #52 TIPP-TEMPO-PRÜFUNG (WPM / CPS)
    {
      id: "typing_speed",
      icon: "⌨",
      cat: "play",
      world: 6,
      name: { de: "Tipp-Tempo-Test (WPM)", en: "Typing Speed Test" },
      desc: {
        de: "Miss deine Schreibgeschwindigkeit in Wörtern/Min. & Zeichen/Sek. mit Bestwert.",
        en: "Measure your typing speed in WPM & characters per second with saved personal best."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ bestWpm: 0 });
        const textsDe = [
          "Jede Sekunde bringt neue Energie in dein digitales Cockpit von Neon Chronos.",
          "Die Zeit steht niemals still und verwandelt kleine Momente in bleibende Erinnerungen.",
          "Praezision und Geduld machen aus einzelnen Sekunden ganze Jahre voller Entdeckungen."
        ];
        const textsEn = [
          "Every single second brings fresh energy into your Neon Chronos digital cockpit.",
          "Time never stands still and turns fleeting moments into lasting memories forever.",
          "Precision and curiosity transform individual seconds into years of cosmic discovery."
        ];
        root._tp = { startMs: 0, target: (isEn ? textsEn : textsDe)[0], done: false };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "TYPING SPEED TEST (WPM & CPS)" : "TIPP-TEMPO-PRÜFUNG (WPM & ZEICHEN/SEK.)"}</div>
            <span class="modal-msg" id="tp-best">${isEn ? "Best" : "Rekord"}: ${store.bestWpm} WPM</span>
          </div>
          <div class="oracle-result" id="tp-prompt" style="margin-bottom:10px;font-size:14px;color:var(--cyan)">${root._tp.target}</div>
          <input type="text" id="tp-in" class="field-input" style="width:100%;margin-bottom:10px" autocomplete="off" placeholder="${isEn ? "Start typing the sentence above …" : "Tippe den Satz oben einfach los …"}">
          <div class="drawer-row">
            <span class="radar-badge" id="tp-res">0 WPM · 0.0 CPS</span>
            <button type="button" id="tp-new" class="capsule-btn secondary">${isEn ? "NEW SENTENCE" : "NEUER SATZ"}</button>
          </div>
        `;
        const pickNew = () => {
          const pool = isEn ? textsEn : textsDe;
          root._tp = { startMs: 0, target: pool[Math.floor(Math.random() * pool.length)], done: false };
          root.querySelector("#tp-prompt").textContent = root._tp.target;
          root.querySelector("#tp-in").value = "";
          root.querySelector("#tp-res").textContent = "0 WPM · 0.0 CPS";
        };
        root.querySelector("#tp-new").addEventListener("click", pickNew);
        root.querySelector("#tp-in").addEventListener("input", (e) => {
          const val = e.target.value;
          if (!root._tp.startMs && val.length > 0) root._tp.startMs = performance.now();
          if (!root._tp.startMs) return;
          const sec = Math.max(0.2, (performance.now() - root._tp.startMs) / 1000);
          let correct = 0;
          for (let i = 0; i < val.length; i++) if (val[i] === root._tp.target[i]) correct++;
          const wpm = Math.round((correct / 5) / (sec / 60));
          const cps = (correct / sec).toFixed(1);
          const acc = Math.round((correct / Math.max(1, val.length)) * 100);
          root.querySelector("#tp-res").textContent = `${wpm} WPM · ${cps} CPS · ${acc}%`;
          if (val === root._tp.target && !root._tp.done) {
            root._tp.done = true;
            if (wpm > store.bestWpm) { store.bestWpm = wpm; ctx.save(); }
            root.querySelector("#tp-best").textContent = `${isEn ? "Best" : "Rekord"}: ${store.bestWpm} WPM`;
            addStars(2);
            tone(987, 0.14);
            ctx.toast({ icon: "⌨", kicker: "TYPING", title: `${wpm} WPM (+2 ★)`, gold: true });
          }
        });
      }
    },

    // #53 PRIMZAHL-JÄGER (ARCADE)
    {
      id: "prime_hunter",
      icon: "🎯",
      cat: "play",
      world: 6,
      name: { de: "Primzahl-Jäger", en: "Prime Hunter Arcade" },
      desc: {
        de: "Jede Sekunde blinkt eine Zahl – klicke blitzschnell, wenn es eine Primzahl ist!",
        en: "A new number flashes every second – strike fast whenever it's a prime number!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ best: 0 });
        root._ph = { running: false, left: 30, score: 0, cur: 0, clicked: false };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "PRIME HUNTER ARCADE (30 SECONDS)" : "PRIMZAHL-JÄGER (30-SEKUNDEN-ARCADE)"}</div>
            <span class="modal-msg" id="ph-best">${isEn ? "Best" : "Rekord"}: ${store.best}</span>
          </div>
          <div class="tg-panel">
            <div class="drawer-row" style="justify-content:center">
              <span class="radar-badge" id="ph-left">30 s</span>
              <span class="radar-badge" id="ph-score">${isEn ? "Score" : "Punkte"}: 0</span>
            </div>
            <div class="tg-display" id="ph-num">–</div>
            <div class="timer-controls">
              <button type="button" id="ph-hit" class="capsule-btn tg-action" disabled>★ ${isEn ? "IT'S PRIME!" : "IST PRIMZAHL!"}</button>
              <button type="button" id="ph-start" class="capsule-btn secondary">▶ START</button>
            </div>
            <div class="tg-feedback" id="ph-fb"></div>
          </div>
        `;
        const roll = () => {
          root._ph.cur = 2 + Math.floor(Math.random() * 98);
          root._ph.clicked = false;
          root.querySelector("#ph-num").textContent = String(root._ph.cur);
        };
        root._rollPh = roll;
        root.querySelector("#ph-start").addEventListener("click", () => {
          root._ph = { running: true, left: 30, score: 0, cur: 0, clicked: false };
          root.querySelector("#ph-hit").disabled = false;
          root.querySelector("#ph-score").textContent = `${isEn ? "Score" : "Punkte"}: 0`;
          root.querySelector("#ph-fb").textContent = "";
          roll();
        });
        root.querySelector("#ph-hit").addEventListener("click", () => {
          if (!root._ph.running || root._ph.clicked) return;
          root._ph.clicked = true;
          if (isPrimeSmall(root._ph.cur)) {
            root._ph.score += 2;
            tone(987, 0.08);
            root.querySelector("#ph-fb").textContent = `★ ${root._ph.cur} ${isEn ? "is prime! (+2)" : "ist prim! (+2)"}`;
          } else {
            root._ph.score = Math.max(0, root._ph.score - 1);
            tone(220, 0.12);
            root.querySelector("#ph-fb").textContent = `${root._ph.cur} ${isEn ? "is not prime (−1)" : "ist keine Primzahl (−1)"}`;
          }
          root.querySelector("#ph-score").textContent = `${isEn ? "Score" : "Punkte"}: ${root._ph.score}`;
        });
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._ph || !root._ph.running) return;
        const isEn = ctx.lang() === "en";
        root._ph.left--;
        root.querySelector("#ph-left").textContent = `${root._ph.left} s`;
        if (root._ph.left <= 0) {
          root._ph.running = false;
          root.querySelector("#ph-hit").disabled = true;
          const store = ctx.getStore({ best: 0 });
          if (root._ph.score > store.best) { store.best = root._ph.score; ctx.save(); }
          root.querySelector("#ph-best").textContent = `${isEn ? "Best" : "Rekord"}: ${store.best}`;
          if (root._ph.score >= 8) addStars(2);
          root.querySelector("#ph-num").textContent = `${isEn ? "DONE:" : "FERTIG:"} ${root._ph.score}`;
        } else {
          root._rollPh();
        }
      }
    },

    // #54 ZEIT-TRESOR KNACKEN
    {
      id: "time_vault",
      icon: "🔐",
      cat: "play",
      world: 6,
      name: { de: "Zeit-Tresor knacken", en: "Time Vault Cracker" },
      desc: {
        de: "Stoppe 3 rotierende Neon-Ringe nacheinander genau in der goldenen Ziel-Kerbe (+5 ★)!",
        en: "Stop 3 spinning neon lock rings one by one inside the golden notch (+5 ★)!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ cracked: 0 });
        root._tv = { stage: 0, angles: [0, 2, 4], speeds: [1.9, -2.6, 3.4], raf: null };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "NEON TIME VAULT CRACKER" : "ZEIT-TRESOR KNACKEN (3 RINGE)"}</div>
            <span class="modal-msg" id="tv-cnt">${isEn ? "Cracked" : "Geknackt"}: ${store.cracked}</span>
          </div>
          <div class="timer-center">
            <canvas id="tv-cv" width="260" height="260" style="width:100%;max-width:250px;height:auto;border-radius:50%;border:1px solid var(--border);background:#030908"></canvas>
            <button type="button" id="tv-lock" class="capsule-btn tg-action">🔓 ${isEn ? "LOCK RING" : "RING EINRASTEN"}</button>
            <div class="tg-feedback" id="tv-fb"></div>
          </div>
        `;
        root.querySelector("#tv-lock").addEventListener("click", () => {
          const tv = root._tv;
          const a = ((tv.angles[tv.stage] % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const diff = Math.min(a, Math.PI * 2 - a); // Ziel liegt bei Winkel 0 (oben)
          if (diff < 0.32) {
            tv.angles[tv.stage] = 0;
            tv.stage++;
            tone(660 + tv.stage * 180, 0.12);
            if (tv.stage >= 3) {
              store.cracked++;
              addStars(5);
              ctx.save();
              root.querySelector("#tv-cnt").textContent = `${isEn ? "Cracked" : "Geknackt"}: ${store.cracked}`;
              root.querySelector("#tv-fb").textContent = isEn ? "★ VAULT CRACKED! (+5 ★)" : "★ TRESOR GEKNACKT! (+5 ★)";
              if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 42 });
              tv.stage = 0;
              tv.angles = [Math.random() * 6, Math.random() * 6, Math.random() * 6];
            } else {
              root.querySelector("#tv-fb").textContent = `${isEn ? "Ring locked!" : "Ring eingerastet!"} (${tv.stage}/3)`;
            }
          } else {
            tone(190, 0.14);
            tv.stage = 0;
            root.querySelector("#tv-fb").textContent = isEn ? "Missed – rings reset!" : "Daneben – Ringe zurückgesetzt!";
          }
        });
      },
      update(root) {
        if (root._tv.raf) return;
        let last = performance.now();
        const loop = (now) => {
          const cv = root.querySelector("#tv-cv");
          if (!cv || NC.state.activeTabId !== "time_vault" || !NC.state.meta.extrasOpen || document.hidden) {
            root._tv.raf = null; return;
          }
          const dt = (now - last) / 1000; last = now;
          const tv = root._tv;
          for (let i = tv.stage; i < 3; i++) tv.angles[i] += tv.speeds[i] * dt;

          const c = cv.getContext("2d");
          const pal = getPalette();
          c.clearRect(0, 0, 260, 260);
          // Goldene Zielzone oben
          c.strokeStyle = pal.gold; c.lineWidth = 4;
          c.beginPath(); c.moveTo(130, 8); c.lineTo(130, 120); c.stroke();

          [104, 76, 48].forEach((r, i) => {
            const locked = i < tv.stage;
            const active = i === tv.stage;
            c.strokeStyle = locked ? pal.gold : (active ? pal.green : "rgba(255,255,255,.18)");
            c.lineWidth = active ? 4 : 2.5;
            c.beginPath(); c.arc(130, 130, r, 0, Math.PI * 2); c.stroke();
            const a = tv.angles[i] - Math.PI / 2;
            c.fillStyle = locked ? pal.gold : (active ? pal.cyan : "rgba(255,255,255,.35)");
            c.beginPath(); c.arc(130 + Math.cos(a) * r, 130 + Math.sin(a) * r, 8, 0, Math.PI * 2); c.fill();
          });
          tv.raf = requestAnimationFrame(loop);
        };
        root._tv.raf = requestAnimationFrame(loop);
      },
      onLeave(root) { if (root._tv && root._tv.raf) { cancelAnimationFrame(root._tv.raf); root._tv.raf = null; } }
    },

    // #55 ZIFFERBLATT-GEDÄCHTNIS (SIMON CHRONO)
    {
      id: "simon_chrono",
      icon: "🧠",
      cat: "play",
      world: 6,
      name: { de: "Simon Chrono (Gedächtnis)", en: "Simon Chrono Memory" },
      desc: {
        de: "6 leuchtende Neon-Sektoren mit eigenen Tönen – merke dir die wachsende Lichtfolge!",
        en: "6 glowing neon pads with unique tones – repeat the ever-growing sequence!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ best: 0 });
        const freqs = [261.6, 329.6, 392.0, 440.0, 523.3, 659.3];
        root._sm = { seq: [], idx: 0, busy: false };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "SIMON CHRONO · SEQUENCE MEMORY" : "SIMON CHRONO · LICHT-GEDÄCHTNIS"}</div>
            <span class="modal-msg" id="sc-best">${isEn ? "Best" : "Rekord"}: ${store.best}</span>
          </div>
          <div class="tg-panel">
            <div id="sc-pads" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:360px"></div>
            <button type="button" id="sc-start" class="capsule-btn">▶ ${isEn ? "START GAME" : "SPIEL STARTEN"}</button>
            <div class="tg-feedback" id="sc-fb"></div>
          </div>
        `;
        const padsWrap = root.querySelector("#sc-pads");
        const flash = (i) => {
          const btn = padsWrap.children[i];
          if (!btn) return;
          btn.style.background = "rgba(var(--green-rgb),.45)";
          btn.style.borderColor = "var(--gold)";
          tone(freqs[i], 0.18);
          setTimeout(() => { btn.style.background = ""; btn.style.borderColor = ""; }, 260);
        };
        const playSeq = () => {
          root._sm.busy = true; root._sm.idx = 0;
          root.querySelector("#sc-fb").textContent = `${isEn ? "Watch Level" : "Zuschauen · Level"} ${root._sm.seq.length} …`;
          root._sm.seq.forEach((pad, step) => {
            setTimeout(() => flash(pad), 420 * (step + 1));
          });
          setTimeout(() => {
            root._sm.busy = false;
            root.querySelector("#sc-fb").textContent = isEn ? "Your turn!" : "Jetzt du!";
          }, 420 * (root._sm.seq.length + 1));
        };
        for (let i = 0; i < 6; i++) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "quiz-opt";
          b.style.cssText = "height:64px;text-align:center;font-size:20px;font-weight:900";
          b.textContent = String(i + 1);
          b.addEventListener("click", () => {
            if (root._sm.busy || !root._sm.seq.length) return;
            flash(i);
            if (i === root._sm.seq[root._sm.idx]) {
              root._sm.idx++;
              if (root._sm.idx >= root._sm.seq.length) {
                const lvl = root._sm.seq.length;
                if (lvl > store.best) { store.best = lvl; ctx.save(); root.querySelector("#sc-best").textContent = `${isEn ? "Best" : "Rekord"}: ${store.best}`; }
                if (lvl % 3 === 0) addStars(2);
                root._sm.seq.push(Math.floor(Math.random() * 6));
                setTimeout(playSeq, 550);
              }
            } else {
              tone(180, 0.25);
              root.querySelector("#sc-fb").textContent = `${isEn ? "Game Over at Level" : "Vorbei in Level"} ${root._sm.seq.length}!`;
              root._sm.seq = [];
            }
          });
          padsWrap.appendChild(b);
        }
        root.querySelector("#sc-start").addEventListener("click", () => {
          root._sm.seq = [Math.floor(Math.random() * 6)];
          playSeq();
        });
      }
    },

    // #56 SEKUNDEN-BÖRSE (SPIELGELD-SIMULATION)
    {
      id: "chronos_market",
      icon: "📈",
      cat: "play",
      world: 6,
      name: { de: "Sekunden-Börse", en: "Chronos Stock Sim" },
      desc: {
        de: "Fiktiver Echtzeit-Kurs im Sekundentakt: kaufe tief, verkaufe hoch (100 % Spielgeld!).",
        en: "Fictional live tick market: buy low, sell high every second (100% play currency!)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ cash: 1000, shares: 0, price: 100, hist: [100] });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "CHRONO-COIN PLAY MARKET (1-SEC TICKS)" : "SEKUNDEN-BÖRSE · CHRONO-COIN (SPIELGELD)"}</div>
            <span class="radar-badge" id="mk-price">100 ₵</span>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:8px">
            <canvas id="mk-cv" width="720" height="160" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="stats-grid" style="margin-bottom:8px">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "CASH" : "GUTHABEN"}</div><div class="stat-value" id="mk-cash">1.000 ₵</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "COINS OWNED" : "DEPOT (COINS)"}</div><div class="stat-value" id="mk-sh">0</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "NET WORTH" : "GESAMTWERT"}</div><div class="stat-value" id="mk-net">1.000 ₵</div></div>
          </div>
          <div class="timer-controls" style="justify-content:flex-start">
            <button type="button" id="mk-buy" class="capsule-btn">${isEn ? "BUY 1" : "1 KAUFEN"}</button>
            <button type="button" id="mk-buy-all" class="capsule-btn secondary">${isEn ? "BUY MAX" : "MAX KAUFEN"}</button>
            <button type="button" id="mk-sell" class="capsule-btn secondary">${isEn ? "SELL 1" : "1 VERKAUFEN"}</button>
            <button type="button" id="mk-sell-all" class="capsule-btn secondary">${isEn ? "SELL ALL" : "ALLES VERKAUFEN"}</button>
          </div>
        `;
        const render = () => {
          root.querySelector("#mk-price").textContent = `${store.price.toFixed(1)} ₵`;
          root.querySelector("#mk-cash").textContent = `${Math.round(store.cash)} ₵`;
          root.querySelector("#mk-sh").textContent = String(store.shares);
          root.querySelector("#mk-net").textContent = `${Math.round(store.cash + store.shares * store.price)} ₵`;
          const cv = root.querySelector("#mk-cv"), c = cv.getContext("2d"), pal = getPalette();
          c.fillStyle = "rgba(3,9,8,0.95)"; c.fillRect(0, 0, cv.width, cv.height);
          const min = Math.min(...store.hist) * 0.96, max = Math.max(...store.hist) * 1.04;
          const span = Math.max(5, max - min);
          c.strokeStyle = pal.green; c.lineWidth = 2.2; c.beginPath();
          store.hist.forEach((p, i) => {
            const x = 10 + (i / Math.max(1, store.hist.length - 1)) * (cv.width - 20);
            const y = cv.height - 14 - ((p - min) / span) * (cv.height - 28);
            if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
          });
          c.stroke();
        };
        root._renderMk = render;
        root.querySelector("#mk-buy").addEventListener("click", () => { if (store.cash >= store.price) { store.cash -= store.price; store.shares++; ctx.save(); render(); } });
        root.querySelector("#mk-buy-all").addEventListener("click", () => { const n = Math.floor(store.cash / store.price); if (n > 0) { store.cash -= n * store.price; store.shares += n; ctx.save(); render(); } });
        root.querySelector("#mk-sell").addEventListener("click", () => { if (store.shares > 0) { store.shares--; store.cash += store.price; ctx.save(); render(); } });
        root.querySelector("#mk-sell-all").addEventListener("click", () => { if (store.shares > 0) { store.cash += store.shares * store.price; store.shares = 0; ctx.save(); render(); } });
        render();
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._renderMk) return;
        const store = ctx.getStore({ cash: 1000, shares: 0, price: 100, hist: [100] });
        const delta = (Math.random() - 0.495) * 8 + (100 - store.price) * 0.03;
        store.price = Math.max(20, Math.min(350, Number((store.price + delta).toFixed(1))));
        store.hist.push(store.price);
        if (store.hist.length > 60) store.hist.shift();
        root._renderMk();
      }
    },

    // #57 TURNIER-SCHACHUHR (2 SPIELER LOKAL)
    {
      id: "chess_clock",
      icon: "♟",
      cat: "play",
      world: 6,
      name: { de: "Turnier-Schachuhr", en: "Tournament Chess Clock" },
      desc: {
        de: "Echte 2-Spieler-Schachuhr mit Fischer-Inkrement (3+2, 5+3, 10+0) fürs Brettspiel am Tisch.",
        en: "Real 2-player tabletop chess clock with Fischer increment (3+2, 5+3, 10+0)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._cc = { base: 300, inc: 3, t: [300, 300], active: -1 };
        const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2,"0")}:${String(Math.max(0, Math.ceil(s)) % 60).padStart(2,"0")}`;
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "2-PLAYER TOURNAMENT CHESS CLOCK" : "2-SPIELER TURNIER-SCHACHUHR (FISCHER-INKREMENT)"}</div>
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip cc-pre" data-b="180" data-i="2">3+2</button>
              <button type="button" class="filter-chip cc-pre active" data-b="300" data-i="3">5+3</button>
              <button type="button" class="filter-chip cc-pre" data-b="600" data-i="0">10+0</button>
              <button type="button" id="cc-reset" class="filter-chip">↺</button>
            </div>
          </div>
          <div class="yc-pair">
            <button type="button" id="cc-p0" class="yc-card" style="cursor:pointer">
              <div class="yc-kicker">${isEn ? "WHITE (CLICK AFTER MOVE)" : "WEISS (NACH ZUG KLICKEN)"}</div>
              <div class="yc-big" id="cc-t0">05:00</div>
            </button>
            <button type="button" id="cc-p1" class="yc-card" style="cursor:pointer">
              <div class="yc-kicker">${isEn ? "BLACK (CLICK AFTER MOVE)" : "SCHWARZ (NACH ZUG KLICKEN)"}</div>
              <div class="yc-big" id="cc-t1">05:00</div>
            </button>
          </div>
        `;
        const render = () => {
          root.querySelector("#cc-t0").textContent = fmt(root._cc.t[0]);
          root.querySelector("#cc-t1").textContent = fmt(root._cc.t[1]);
          root.querySelector("#cc-p0").classList.toggle("highlight", root._cc.active === 0);
          root.querySelector("#cc-p1").classList.toggle("highlight", root._cc.active === 1);
        };
        root._renderCc = render;
        const press = (player) => {
          if (root._cc.t[0] <= 0 || root._cc.t[1] <= 0) return;
          if (root._cc.active === -1) root._cc.active = 1 - player;
          else if (root._cc.active === player) {
            root._cc.t[player] += root._cc.inc;
            root._cc.active = 1 - player;
          }
          tone(player === 0 ? 520 : 660, 0.05);
          render();
        };
        root.querySelector("#cc-p0").addEventListener("click", () => press(0));
        root.querySelector("#cc-p1").addEventListener("click", () => press(1));
        root.querySelector("#cc-reset").addEventListener("click", () => {
          root._cc.t = [root._cc.base, root._cc.base]; root._cc.active = -1; render();
        });
        root.querySelectorAll(".cc-pre").forEach(b => b.addEventListener("click", () => {
          root._cc.base = Number(b.dataset.b); root._cc.inc = Number(b.dataset.i);
          root._cc.t = [root._cc.base, root._cc.base]; root._cc.active = -1;
          root.querySelectorAll(".cc-pre").forEach(x => x.classList.toggle("active", x === b));
          render();
        }));
        render();
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._cc || root._cc.active === -1) return;
        const p = root._cc.active;
        root._cc.t[p] = Math.max(0, root._cc.t[p] - 1);
        if (root._cc.t[p] <= 0) {
          root._cc.active = -1;
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
        }
        root._renderCc();
      }
    },

    // #58 1,000-HZ-KLICK-KONSTANZ
    {
      id: "click_constancy",
      icon: "⏱",
      cat: "play",
      world: 6,
      name: { de: "1-Hz-Klick-Konstanz", en: "1.000 Hz Tap Constancy" },
      desc: {
        de: "Tippe 6× so genau wie möglich im exakten 1-Sekunden-Takt – wer kommt am nächsten an 0 ms?",
        en: "Tap 6 times at exact 1,000 ms intervals – see how close to 0 ms error you can get!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ bestErr: null });
        root._kc = { taps: [] };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "1.000 HZ TAP CONSTANCY TEST (6 TAPS)" : "1,000-HZ-KLICK-KONSTANZ (6× GENAU 1 SEK.)"}</div>
            <span class="modal-msg" id="kc-best">${isEn ? "Best" : "Rekord"}: ${store.bestErr !== null ? `±${store.bestErr} ms` : "–"}</span>
          </div>
          <div class="tg-panel">
            <button type="button" id="kc-pad" class="reflex-pad">${isEn ? "TAP 6× EVERY 1.000 SECOND" : "6× IM EXAKTEN 1-SEK.-TAKT TIPPEN"}</button>
            <div class="tg-feedback" id="kc-fb"></div>
          </div>
        `;
        root.querySelector("#kc-pad").addEventListener("click", () => {
          const now = performance.now();
          root._kc.taps.push(now);
          tone(740, 0.05);
          const cnt = root._kc.taps.length;
          if (cnt < 6) {
            root.querySelector("#kc-fb").textContent = `${cnt} / 6 …`;
            return;
          }
          const diffs = [];
          for (let i = 1; i < 6; i++) diffs.push(Math.abs((root._kc.taps[i] - root._kc.taps[i - 1]) - 1000));
          const avgErr = Math.round(diffs.reduce((a, b) => a + b, 0) / diffs.length);
          root._kc.taps = [];
          if (store.bestErr === null || avgErr < store.bestErr) {
            store.bestErr = avgErr;
            ctx.save();
            root.querySelector("#kc-best").textContent = `${isEn ? "Best" : "Rekord"}: ±${avgErr} ms`;
          }
          if (avgErr <= 60) addStars(3);
          root.querySelector("#kc-fb").textContent = isEn
            ? `Average error: ±${avgErr} ms ${avgErr <= 60 ? "★ PRECISION! (+3 ★)" : ""}`
            : `Durchschnitts-Abweichung: ±${avgErr} ms ${avgErr <= 60 ? "★ UHRWERK! (+3 ★)" : ""}`;
        });
      }
    },

    // #59 WORT-KETTE GEGEN DIE UHR
    {
      id: "word_chain",
      icon: "🔤",
      cat: "play",
      world: 6,
      name: { de: "Wort-Kette (15s)", en: "15s Word Chain" },
      desc: {
        de: "Bilde innerhalb von 15 Sekunden ein neues Wort mit dem Endbuchstaben des vorigen!",
        en: "Type a new word starting with the last letter of the previous word within 15 seconds!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ best: 0 });
        const startWord = isEn ? "CHRONOS" : "ZEIT";
        root._wc = { active: false, left: 15, last: startWord, used: new Set([startWord]), score: 0 };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "15-SECOND WORD CHAIN" : "WORT-KETTE GEGEN DIE UHR (15 SEK.)"}</div>
            <span class="modal-msg" id="wch-best">${isEn ? "Best" : "Rekord"}: ${store.best}</span>
          </div>
          <div class="tg-panel">
            <div class="drawer-row" style="justify-content:center">
              <span class="radar-badge" id="wch-left">15 s</span>
              <span class="radar-badge" id="wch-score">0</span>
            </div>
            <div class="tg-display" id="wch-word" style="font-size:28px">${startWord}</div>
            <form id="wch-form" class="capsule-form" style="width:100%;max-width:400px;margin-bottom:0">
              <input type="text" id="wch-in" class="capsule-input" autocomplete="off" placeholder="${isEn ? "Next word starting with S …" : "Nächstes Wort mit T …"}">
              <button type="submit" class="capsule-btn">OK</button>
            </form>
            <div class="tg-feedback" id="wch-fb"></div>
          </div>
        `;
        root.querySelector("#wch-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const inp = root.querySelector("#wch-in");
          const w = inp.value.trim().toUpperCase().replace(/[^A-ZÄÖÜ]/g, "");
          const need = root._wc.last[root._wc.last.length - 1];
          if (w.length < 2 || w[0] !== need || root._wc.used.has(w)) {
            tone(210, 0.12);
            root.querySelector("#wch-fb").textContent = isEn
              ? `Must start with "${need}", min 2 letters & unused!`
              : `Muss mit „${need}“ beginnen, mind. 2 Buchstaben & neu sein!`;
            return;
          }
          root._wc.active = true;
          root._wc.used.add(w);
          root._wc.last = w;
          root._wc.score++;
          root._wc.left = 15;
          tone(880, 0.07);
          if (root._wc.score > store.best) { store.best = root._wc.score; ctx.save(); root.querySelector("#wch-best").textContent = `${isEn ? "Best" : "Rekord"}: ${store.best}`; }
          root.querySelector("#wch-word").textContent = w;
          root.querySelector("#wch-score").textContent = String(root._wc.score);
          root.querySelector("#wch-left").textContent = "15 s";
          inp.value = "";
          inp.placeholder = `${isEn ? "Next word starting with" : "Nächstes Wort mit"} ${w[w.length - 1]} …`;
          root.querySelector("#wch-fb").textContent = "★ OK!";
        });
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._wc || !root._wc.active) return;
        const isEn = ctx.lang() === "en";
        root._wc.left--;
        root.querySelector("#wch-left").textContent = `${root._wc.left} s`;
        if (root._wc.left <= 0) {
          root._wc.active = false;
          const sw = isEn ? "CHRONOS" : "ZEIT";
          root.querySelector("#wch-fb").textContent = `${isEn ? "Time's up! Chain:" : "Zeit um! Kette:"} ${root._wc.score}`;
          root._wc = { active: false, left: 15, last: sw, used: new Set([sw]), score: 0 };
          root.querySelector("#wch-word").textContent = sw;
        }
      }
    },

    // #60 15ER-SCHIEBEPUZZLE AUF ZEIT
    {
      id: "slide_puzzle",
      icon: "🧩",
      cat: "play",
      world: 6,
      name: { de: "15er-Schiebepuzzle", en: "15-Slide Puzzle" },
      desc: {
        de: "Klassisches 4×4-Zahlenpuzzle mit Live-Stoppuhr, Zugzähler & Bestzeit (+5 ★)!",
        en: "Classic 4×4 sliding puzzle with live timer, move counter & saved best time (+5 ★)!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ bestSec: null });
        root._spz = { tiles: [], moves: 0, sec: 0, active: false };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "15-SLIDE PUZZLE AGAINST THE CLOCK" : "15ER-SCHIEBEPUZZLE AUF ZEIT"}</div>
            <span class="modal-msg" id="spz-best">${isEn ? "Best" : "Bestzeit"}: ${store.bestSec !== null ? `${store.bestSec} s` : "–"}</span>
          </div>
          <div class="tg-panel">
            <div class="drawer-row" style="justify-content:center">
              <span class="radar-badge" id="spz-time">0 s</span>
              <span class="radar-badge" id="spz-moves">${isEn ? "Moves" : "Züge"}: 0</span>
              <button type="button" id="spz-new" class="capsule-btn secondary">↺ ${isEn ? "SHUFFLE" : "MISCHEN"}</button>
            </div>
            <div id="spz-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:270px"></div>
            <div class="tg-feedback" id="spz-fb"></div>
          </div>
        `;
        const isSolved = (arr) => arr.every((v, i) => v === (i === 15 ? 0 : i + 1));
        const shuffle = () => {
          const arr = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
          let empty = 15;
          // 90 zufällige gültige Züge -> 100% garantiert lösbar!
          for (let step = 0; step < 90; step++) {
            const r = Math.floor(empty / 4), c = empty % 4, nbrs = [];
            if (r > 0) nbrs.push(empty - 4); if (r < 3) nbrs.push(empty + 4);
            if (c > 0) nbrs.push(empty - 1); if (c < 3) nbrs.push(empty + 1);
            const pick = nbrs[Math.floor(Math.random() * nbrs.length)];
            [arr[empty], arr[pick]] = [arr[pick], arr[empty]];
            empty = pick;
          }
          root._spz = { tiles: arr, moves: 0, sec: 0, active: false };
          root.querySelector("#spz-fb").textContent = "";
          render();
        };
        const render = () => {
          const g = root.querySelector("#spz-grid");
          g.textContent = "";
          root.querySelector("#spz-time").textContent = `${root._spz.sec} s`;
          root.querySelector("#spz-moves").textContent = `${isEn ? "Moves" : "Züge"}: ${root._spz.moves}`;
          root._spz.tiles.forEach((v, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.style.cssText = `height:56px;border-radius:10px;font-family:Consolas,monospace;font-size:18px;font-weight:900;cursor:${v ? "pointer" : "default"};border:1px solid ${v ? "var(--border)" : "transparent"};background:${v ? "linear-gradient(145deg,var(--card-grad-1),var(--card-grad-2))" : "rgba(0,0,0,.2)"};color:${v === idx + 1 ? "var(--green)" : "var(--words)"}`;
            b.textContent = v ? String(v) : "";
            if (v) b.addEventListener("click", () => {
              const empty = root._spz.tiles.indexOf(0);
              const r1 = Math.floor(idx / 4), c1 = idx % 4, r2 = Math.floor(empty / 4), c2 = empty % 4;
              if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
              root._spz.active = true;
              [root._spz.tiles[idx], root._spz.tiles[empty]] = [root._spz.tiles[empty], root._spz.tiles[idx]];
              root._spz.moves++;
              tone(620, 0.04);
              if (isSolved(root._spz.tiles)) {
                root._spz.active = false;
                if (store.bestSec === null || root._spz.sec < store.bestSec) { store.bestSec = root._spz.sec; ctx.save(); root.querySelector("#spz-best").textContent = `${isEn ? "Best" : "Bestzeit"}: ${store.bestSec} s`; }
                addStars(5);
                if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 44 });
                root.querySelector("#spz-fb").textContent = isEn ? "★ SOLVED! (+5 ★)" : "★ GELÖST! (+5 ★)";
              }
              render();
            });
            g.appendChild(b);
          });
        };
        root.querySelector("#spz-new").addEventListener("click", shuffle);
        shuffle();
      },
      update(root, ctx, isLive) {
        if (isLive && root._spz && root._spz.active) {
          root._spz.sec++;
          const t = root.querySelector("#spz-time");
          if (t) t.textContent = `${root._spz.sec} s`;
        }
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
