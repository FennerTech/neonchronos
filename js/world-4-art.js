/* ==========================================================================
   NEON CHRONOS – Welt 4 (Paket 5): Generative Kunst & Zeit-Maschinen (#31–#40)
   100 % lokal, zweisprachig DE/EN, 0 Audiodateien, Lazy-Mount.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--bg").trim() || "#050b0a",
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78",
      words: cs.getPropertyValue("--words").trim() || "#b1f8d4"
    };
  }

  // 3x5 Pixel-Font für ASCII-Banner (#37)
  const FONT_3X5 = {
    "0": ["111","101","101","101","111"],
    "1": ["010","110","010","010","111"],
    "2": ["111","001","111","100","111"],
    "3": ["111","001","111","001","111"],
    "4": ["101","101","111","001","001"],
    "5": ["111","100","111","001","111"],
    "6": ["111","100","111","101","111"],
    "7": ["111","001","001","010","010"],
    "8": ["111","101","111","101","111"],
    "9": ["111","101","111","001","111"],
    ".": ["000","000","000","000","010"],
    ",": ["000","000","000","010","100"]
  };

  function renderAsciiBanner(str, style) {
    const chOn = style === "hash" ? "##" : (style === "box" ? "▓▓" : "██");
    const chOff = "  ";
    const lines = ["", "", "", "", ""];
    for (const ch of str) {
      const g = FONT_3X5[ch] || FONT_3X5["0"];
      for (let r = 0; r < 5; r++) {
        lines[r] += g[r].replace(/1/g, chOn).replace(/0/g, chOff) + " ";
      }
    }
    return lines.join("\n");
  }

  // ====================
  // REGISTRIERUNG WELT 4 (#31–#40)
  // ====================
  NC.ext.registerWorld([
    // #31 CONWAY'S GAME OF LIFE (1-HZ-TAKT)
    {
      id: "game_of_life",
      icon: "🧬",
      cat: "art",
      world: 4,
      name: { de: "Game of Life (1 Hz)", en: "Game of Life (1 Hz)" },
      desc: {
        de: "Conways zellulärer Automat: exakt 1 neue Generation pro realer Sekunde – klickbar!",
        en: "Conway's cellular automaton: 1 new generation every real second – click to toggle cells!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const W = 36, H = 18;
        root._gol = { W, H, gen: 0, running: true, grid: new Uint8Array(W * H) };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "CONWAY'S GAME OF LIFE (1 GEN / SECOND)" : "CONWAY'S GAME OF LIFE (1 GENERATION / SEK.)"}</div>
            <span class="radar-badge" id="gol-gen">Gen 0</span>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:8px">
            <canvas id="gol-cv" width="720" height="360" style="display:block;width:100%;height:auto;cursor:crosshair"></canvas>
          </div>
          <div class="timer-controls" style="justify-content:flex-start">
            <button type="button" id="gol-toggle" class="capsule-btn">⏸ PAUSE</button>
            <button type="button" id="gol-rand" class="capsule-btn secondary">${isEn ? "RANDOM" : "ZUFALL"}</button>
            <button type="button" id="gol-glider" class="capsule-btn secondary">GLIDER</button>
            <button type="button" id="gol-clear" class="capsule-btn secondary">${isEn ? "CLEAR" : "LEEREN"}</button>
          </div>
        `;
        const cv = root.querySelector("#gol-cv");
        const draw = () => {
          const c = cv.getContext("2d");
          const pal = getPalette();
          c.fillStyle = "rgba(3, 9, 8, 0.96)";
          c.fillRect(0, 0, cv.width, cv.height);
          const cw = cv.width / W, ch = cv.height / H;
          let alive = 0;
          for (let y = 0; y < H; y++) {
            for (let x = 0; x < W; x++) {
              if (root._gol.grid[y * W + x]) {
                alive++;
                c.fillStyle = (x + y) % 2 === 0 ? pal.green : pal.cyan;
                c.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
              } else {
                c.strokeStyle = "rgba(99,255,174,0.06)";
                c.strokeRect(x * cw, y * ch, cw, ch);
              }
            }
          }
          root.querySelector("#gol-gen").textContent = `Gen ${root._gol.gen} · ${alive}`;
        };
        const seedRandom = () => {
          root._gol.gen = 0;
          for (let i = 0; i < W * H; i++) root._gol.grid[i] = Math.random() < 0.28 ? 1 : 0;
          draw();
        };
        const seedGlider = () => {
          root._gol.grid.fill(0); root._gol.gen = 0;
          [[1,0],[2,1],[0,2],[1,2],[2,2],[14,6],[15,6],[16,6],[14,7],[15,8]].forEach(([x, y]) => {
            root._gol.grid[y * W + x] = 1;
          });
          draw();
        };
        root._drawGol = draw;
        cv.addEventListener("click", (e) => {
          const r = cv.getBoundingClientRect();
          const x = Math.floor(((e.clientX - r.left) / r.width) * W);
          const y = Math.floor(((e.clientY - r.top) / r.height) * H);
          if (x >= 0 && x < W && y >= 0 && y < H) {
            root._gol.grid[y * W + x] ^= 1;
            draw();
          }
        });
        root.querySelector("#gol-toggle").addEventListener("click", (e) => {
          root._gol.running = !root._gol.running;
          e.target.textContent = root._gol.running ? "⏸ PAUSE" : "▶ START";
        });
        root.querySelector("#gol-rand").addEventListener("click", seedRandom);
        root.querySelector("#gol-glider").addEventListener("click", seedGlider);
        root.querySelector("#gol-clear").addEventListener("click", () => { root._gol.grid.fill(0); root._gol.gen = 0; draw(); });
        seedRandom();
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._gol || !root._gol.running) return;
        const { W, H, grid } = root._gol;
        const next = new Uint8Array(W * H);
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            let n = 0;
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const nx = (x + dx + W) % W, ny = (y + dy + H) % H;
                n += grid[ny * W + nx];
              }
            }
            const cur = grid[y * W + x];
            next[y * W + x] = (cur && (n === 2 || n === 3)) || (!cur && n === 3) ? 1 : 0;
          }
        }
        root._gol.grid = next;
        root._gol.gen++;
        root._drawGol();
      }
    },

    // #32 LANGTONS AMEISE
    {
      id: "langtons_ant",
      icon: "🐜",
      cat: "art",
      world: 4,
      name: { de: "Langtons Ameise", en: "Langton's Ant" },
      desc: {
        de: "Digitale Ameise: 1 Schritt pro Sekunde (oder Zeitraffer), bis die berühmte Straße entsteht.",
        en: "Digital ant: 1 step per second (or fast-forward) until the emergent highway appears."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const W = 48, H = 24;
        root._ant = { W, H, x: 24, y: 12, dir: 0, steps: 0, grid: new Uint8Array(W * H) };
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LANGTON'S ANT (1 STEP / SECOND)" : "LANGTONS AMEISE (1 SCHRITT / SEKUNDE)"}</div>
            <span class="radar-badge" id="ant-steps">0</span>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:8px">
            <canvas id="ant-cv" width="720" height="360" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="timer-controls" style="justify-content:flex-start">
            <button type="button" id="ant-boost" class="capsule-btn">⚡ +200 ${isEn ? "STEPS" : "SCHRITTE"}</button>
            <button type="button" id="ant-reset" class="capsule-btn secondary">↺ RESET</button>
          </div>
        `;
        const stepOnce = () => {
          const a = root._ant;
          const idx = a.y * a.W + a.x;
          if (a.grid[idx] === 0) { a.dir = (a.dir + 1) % 4; a.grid[idx] = 1; }
          else { a.dir = (a.dir + 3) % 4; a.grid[idx] = 0; }
          const dx = [0, 1, 0, -1][a.dir], dy = [-1, 0, 1, 0][a.dir];
          a.x = (a.x + dx + a.W) % a.W;
          a.y = (a.y + dy + a.H) % a.H;
          a.steps++;
        };
        const draw = () => {
          const cv = root.querySelector("#ant-cv");
          const c = cv.getContext("2d");
          const pal = getPalette();
          const a = root._ant;
          c.fillStyle = "rgba(3, 9, 8, 0.96)";
          c.fillRect(0, 0, cv.width, cv.height);
          const cw = cv.width / a.W, ch = cv.height / a.H;
          for (let y = 0; y < a.H; y++) {
            for (let x = 0; x < a.W; x++) {
              if (a.grid[y * a.W + x]) {
                c.fillStyle = pal.cyan;
                c.fillRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
              }
            }
          }
          c.fillStyle = pal.gold;
          c.fillRect(a.x * cw, a.y * ch, cw, ch);
          root.querySelector("#ant-steps").textContent = `${ctx.fmtNum(a.steps)} ${isEn ? "steps" : "Schritte"}`;
        };
        root._stepAnt = () => { stepOnce(); draw(); };
        root.querySelector("#ant-boost").addEventListener("click", () => { for (let i = 0; i < 200; i++) stepOnce(); draw(); });
        root.querySelector("#ant-reset").addEventListener("click", () => {
          root._ant = { W, H, x: 24, y: 12, dir: 0, steps: 0, grid: new Uint8Array(W * H) };
          draw();
        });
        draw();
      },
      update(root, ctx, isLive) {
        if (isLive && root._stepAnt) root._stepAnt();
      }
    },

    // #33 SEKUNDEN-BARCODE & MATRIX-CODE
    {
      id: "sec_barcode",
      icon: "▮",
      cat: "art",
      world: 4,
      name: { de: "Sekunden-Barcode", en: "Second Barcode & Matrix" },
      desc: {
        de: "Verwandelt deine laufende Sekunde live in einen Neon-Strichcode & symmetrischen Matrix-Code.",
        en: "Turns your live second into a neon barcode & symmetric pixel matrix seal."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE SECOND BARCODE & MATRIX SEAL" : "SEKUNDEN-BARCODE & PIXEL-MATRIX-SIEGEL"}</div>
            <button type="button" id="bc-dl" class="capsule-btn secondary">↓ PNG</button>
          </div>
          <div class="cosmic-canvas-wrap">
            <canvas id="bc-cv" width="720" height="220" style="display:block;width:100%;height:auto"></canvas>
          </div>
        `;
        root.querySelector("#bc-dl").addEventListener("click", () => {
          const cv = root.querySelector("#bc-cv");
          const a = document.createElement("a");
          a.download = `neon-chronos-barcode-${NC.state.count.toString()}.png`;
          a.href = cv.toDataURL("image/png");
          document.body.appendChild(a); a.click(); a.remove();
        });
      },
      update(root, ctx) {
        const cv = root.querySelector("#bc-cv");
        if (!cv) return;
        const c = cv.getContext("2d");
        const pal = getPalette();
        const bin = NC.state.count.toString(2).padStart(48, "0").slice(-48);
        c.fillStyle = pal.bg;
        c.fillRect(0, 0, cv.width, cv.height);

        // Links: Neon-Barcode
        const startX = 36, barW = 8;
        for (let i = 0; i < bin.length; i++) {
          if (bin[i] === "1") {
            c.fillStyle = i % 3 === 0 ? pal.cyan : pal.green;
            c.fillRect(startX + i * barW, 30, barW - 2, 130);
          } else {
            c.fillStyle = "rgba(255,255,255,0.06)";
            c.fillRect(startX + i * barW, 30, barW - 2, 130);
          }
        }
        c.fillStyle = pal.gold;
        c.font = "800 16px Consolas, monospace";
        c.fillText(`NC-${ctx.fmtNum(NC.state.count)}`, startX, 186);

        // Rechts: Symmetrisches 9x9 Matrix-Siegel
        const mx = 520, my = 30, cell = 16;
        let hash = Number(NC.state.count % 2147483647n) || 1;
        const nextBit = () => { hash = (Math.imul(1664525, hash) + 1013904223) >>> 0; return (hash >>> 24) & 1; };
        for (let r = 0; r < 9; r++) {
          for (let col = 0; col <= 4; col++) {
            if (nextBit()) {
              c.fillStyle = (r + col) % 3 === 0 ? pal.gold : pal.green;
              c.fillRect(mx + col * cell, my + r * cell, cell - 2, cell - 2);
              c.fillRect(mx + (8 - col) * cell, my + r * cell, cell - 2, cell - 2);
            }
          }
        }
      }
    },

    // #34 HEX-FARB-UHR
    {
      id: "hex_color_clock",
      icon: "🎨",
      cat: "art",
      world: 4,
      name: { de: "Hex-Farb-Uhr", en: "Hex Color Clock" },
      desc: {
        de: "Macht aus HH:MM:SS live den passenden Farbcode (#HHMMSS) – direkt als Theme übernehmbar!",
        en: "Turns HH:MM:SS live into its matching #HHMMSS hex color – apply as your theme in 1 click!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "LIVE HEX COLOR CLOCK (#HHMMSS)" : "HEX-FARB-UHR (#HHMMSS)"}</div></div>
          <div id="hcc-box" style="padding:32px 16px;border-radius:14px;border:1px solid var(--border);text-align:center;margin-bottom:10px;transition:background .4s">
            <div id="hcc-hex" style="font-family:Consolas,monospace;font-size:clamp(28px,6vw,52px);font-weight:900;color:#fff;text-shadow:0 2px 12px #000">#000000</div>
            <div id="hcc-rgb" style="margin-top:6px;font-family:Consolas,monospace;font-size:12px;color:#fff;text-shadow:0 1px 6px #000">rgb(0, 0, 0)</div>
          </div>
          <button type="button" id="hcc-apply" class="capsule-btn">${isEn ? "USE CURRENT COLOR AS MY THEME" : "AKTUELLE FARBE ALS MEIN THEME ÜBERNEHMEN"}</button>
        `;
        root.querySelector("#hcc-apply").addEventListener("click", () => {
          const hex = root.dataset.curBright || "#63ffae";
          NC.state.meta.customColors.green = hex;
          NC.state.meta.theme = "custom";
          NC.state.meta.autoTheme = false;
          NC.state.meta.evolutionMode = false;
          NC.ui.applyTheme("custom");
          ctx.save();
          ctx.toast({ icon: "🎨", kicker: "HEX THEME", title: hex });
        });
      },
      update(root) {
        const box = root.querySelector("#hcc-box");
        if (!box) return;
        const now = new Date();
        const r = Math.round((now.getHours() / 23) * 200 + 40);
        const g = Math.round((now.getMinutes() / 59) * 200 + 40);
        const b = Math.round((now.getSeconds() / 59) * 200 + 40);
        const rawHex = `#${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;
        const brightHex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
        root.dataset.curBright = brightHex;
        box.style.background = `linear-gradient(135deg, ${rawHex}, ${brightHex})`;
        root.querySelector("#hcc-hex").textContent = rawHex.toUpperCase();
        root.querySelector("#hcc-rgb").textContent = `Neon-Mix: ${brightHex.toUpperCase()} · rgb(${r}, ${g}, ${b})`;
      }
    },

    // #35 WACHSENDES NEON-LABYRINTH
    {
      id: "neon_maze",
      icon: "🧩",
      cat: "art",
      world: 4,
      name: { de: "Wachsendes Labyrinth", en: "Growing Neon Maze" },
      desc: {
        de: "Jede Sekunde entsteht 1 neuer Gang – steuere danach deinen Lichtpunkt ins goldene Ziel!",
        en: "Grows by 1 new corridor every second – then guide your neon dot to the golden goal!"
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const cols = 13, rows = 7;
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "GROWING NEON MAZE (+1 CELL / SEC)" : "WACHSENDES NEON-LABYRINTH (+1 GANG / SEK.)"}</div>
            <div class="controls-group">
              <button type="button" id="mz-finish" class="capsule-btn secondary">${isEn ? "FINISH NOW" : "SOFORT FERTIG"}</button>
              <button type="button" id="mz-new" class="capsule-btn secondary">↺ ${isEn ? "NEW" : "NEU"}</button>
            </div>
          </div>
          <div class="cosmic-canvas-wrap" style="margin-bottom:8px">
            <canvas id="mz-cv" width="650" height="350" style="display:block;width:100%;height:auto"></canvas>
          </div>
          <div class="timer-controls">
            <button type="button" class="pill-btn mz-move" data-d="0,-1">▲</button>
            <button type="button" class="pill-btn mz-move" data-d="-1,0">◀</button>
            <button type="button" class="pill-btn mz-move" data-d="0,1">▼</button>
            <button type="button" class="pill-btn mz-move" data-d="1,0">▶</button>
            <span class="modal-msg" id="mz-msg"></span>
          </div>
        `;
        const initMaze = () => {
          const cells = Array.from({ length: cols * rows }, () => ({ v: false, w: [1, 1, 1, 1] })); // T,R,B,L
          cells[0].v = true;
          root._mz = { cols, rows, cells, stack: [0], px: 0, py: 0, won: false };
          root.querySelector("#mz-msg").textContent = "";
          draw();
        };
        const stepGen = () => {
          const m = root._mz;
          if (!m.stack.length) return false;
          const cur = m.stack[m.stack.length - 1];
          const cx = cur % cols, cy = Math.floor(cur / cols);
          const nbrs = [];
          [[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]].forEach(([dx, dy, w1, w2]) => {
            const nx = cx + dx, ny = cy + dy;
            if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !m.cells[ny * cols + nx].v) {
              nbrs.push([ny * cols + nx, w1, w2]);
            }
          });
          if (!nbrs.length) { m.stack.pop(); return true; }
          const [nxt, w1, w2] = nbrs[Math.floor(Math.random() * nbrs.length)];
          m.cells[cur].w[w1] = 0; m.cells[nxt].w[w2] = 0; m.cells[nxt].v = true;
          m.stack.push(nxt);
          return true;
        };
        const draw = () => {
          const cv = root.querySelector("#mz-cv");
          const c = cv.getContext("2d");
          const pal = getPalette();
          const m = root._mz;
          const cw = cv.width / cols, ch = cv.height / rows;
          c.fillStyle = "rgba(3, 9, 8, 0.96)";
          c.fillRect(0, 0, cv.width, cv.height);
          for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
              const cell = m.cells[y * cols + x];
              if (!cell.v) continue;
              c.fillStyle = "rgba(99,255,174,0.06)";
              c.fillRect(x * cw, y * ch, cw, ch);
              c.strokeStyle = pal.green; c.lineWidth = 2;
              const px = x * cw, py = y * ch;
              if (cell.w[0]) { c.beginPath(); c.moveTo(px, py); c.lineTo(px + cw, py); c.stroke(); }
              if (cell.w[1]) { c.beginPath(); c.moveTo(px + cw, py); c.lineTo(px + cw, py + ch); c.stroke(); }
              if (cell.w[2]) { c.beginPath(); c.moveTo(px, py + ch); c.lineTo(px + cw, py + ch); c.stroke(); }
              if (cell.w[3]) { c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + ch); c.stroke(); }
            }
          }
          // Ziel unten rechts
          c.fillStyle = pal.gold;
          c.beginPath(); c.arc((cols - 0.5) * cw, (rows - 0.5) * ch, 10, 0, Math.PI * 2); c.fill();
          // Spieler
          c.fillStyle = pal.cyan;
          c.beginPath(); c.arc((m.px + 0.5) * cw, (m.py + 0.5) * ch, 9, 0, Math.PI * 2); c.fill();
        };
        const move = (dx, dy) => {
          const m = root._mz;
          if (!m || m.won) return;
          const dirIdx = dy === -1 ? 0 : dx === 1 ? 1 : dy === 1 ? 2 : 3;
          const cell = m.cells[m.py * cols + m.px];
          if (cell.w[dirIdx]) return;
          m.px += dx; m.py += dy;
          if (m.px === cols - 1 && m.py === rows - 1) {
            m.won = true;
            NC.state.meta.challenges.stars = (NC.state.meta.challenges.stars || 0) + 3;
            ctx.save();
            root.querySelector("#mz-msg").textContent = isEn ? "★ GOAL REACHED! (+3 ★)" : "★ ZIEL ERREICHT! (+3 ★)";
            if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 36 });
          }
          draw();
        };
        root._stepMaze = () => { if (stepGen()) draw(); };
        root.querySelector("#mz-finish").addEventListener("click", () => { while (stepGen()) {} draw(); });
        root.querySelector("#mz-new").addEventListener("click", initMaze);
        root.querySelectorAll(".mz-move").forEach(b => b.addEventListener("click", () => {
          const [dx, dy] = b.dataset.d.split(",").map(Number);
          move(dx, dy);
        }));
        initMaze();
      },
      update(root, ctx, isLive) {
        if (isLive && root._stepMaze) root._stepMaze();
      }
    },

    // #36 SEKUNDEN-KALEIDOSKOP
    {
      id: "kaleidoscope",
      icon: "❄",
      cat: "art",
      world: 4,
      name: { de: "Sekunden-Kaleidoskop", en: "Second Kaleidoscope" },
      desc: {
        de: "Spiegelndes Neon-Kaleidoskop, das exakt im 1-Sekunden-Impuls neue Symmetrien dreht.",
        en: "Symmetric neon kaleidoscope rotating into fresh geometric patterns every second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.dataset.sym = "12";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "1-HZ NEON KALEIDOSCOPE" : "SEKUNDEN-KALEIDOSKOP (1-HZ-IMPULS)"}</div>
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip ks-sym" data-s="6">6×</button>
              <button type="button" class="filter-chip ks-sym" data-s="8">8×</button>
              <button type="button" class="filter-chip ks-sym active" data-s="12">12×</button>
            </div>
          </div>
          <div class="timer-center">
            <canvas id="ks-cv" width="340" height="340" style="width:100%;max-width:320px;height:auto;border-radius:50%;border:1px solid var(--border);background:#040a08"></canvas>
          </div>
        `;
        root.querySelectorAll(".ks-sym").forEach(b => b.addEventListener("click", () => {
          root.dataset.sym = b.dataset.s;
          root.querySelectorAll(".ks-sym").forEach(x => x.classList.toggle("active", x === b));
          this.update(root, ctx);
        }));
      },
      update(root) {
        const cv = root.querySelector("#ks-cv");
        if (!cv) return;
        const c = cv.getContext("2d");
        const pal = getPalette();
        const sym = Number(root.dataset.sym) || 12;
        const t = Number(NC.state.count % 3600n);
        c.fillStyle = "rgba(4, 10, 9, 0.35)";
        c.fillRect(0, 0, 340, 340);
        c.save();
        c.translate(170, 170);
        for (let i = 0; i < sym; i++) {
          c.save();
          c.rotate((i / sym) * Math.PI * 2 + t * 0.08);
          c.strokeStyle = i % 3 === 0 ? pal.gold : (i % 2 === 0 ? pal.green : pal.cyan);
          c.lineWidth = 1.8;
          const r1 = 35 + ((t * 17) % 55);
          const r2 = 85 + ((t * 29) % 65);
          c.beginPath();
          c.moveTo(r1, 0);
          c.quadraticCurveTo(r1 + 25, 28, r2, 12);
          c.stroke();
          c.fillStyle = pal.cyan;
          c.beginPath(); c.arc(r2, 12, 3, 0, Math.PI * 2); c.fill();
          c.restore();
        }
        c.restore();
      }
    },

    // #37 ASCII- & BANNER-ZÄHLER
    {
      id: "ascii_display",
      icon: "⌨",
      cat: "art",
      world: 4,
      name: { de: "ASCII-Banner-Zähler", en: "ASCII Banner Counter" },
      desc: {
        de: "Riesige Retro-Terminal-ASCII-Art-Ziffern in 3 Stilen + 1-Klick-Kopieren.",
        en: "Giant retro terminal ASCII-art digits in 3 selectable block styles + 1-click copy."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.dataset.style = "block";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "RETRO ASCII-ART BANNER COUNTER" : "ASCII- & BANNER-ZÄHLER"}</div>
            <div class="filter-row" style="margin-bottom:0">
              <button type="button" class="filter-chip asc-st active" data-st="block">██</button>
              <button type="button" class="filter-chip asc-st" data-st="box">▓▓</button>
              <button type="button" class="filter-chip asc-st" data-st="hash">##</button>
              <button type="button" id="asc-copy" class="filter-chip">${isEn ? "COPY" : "KOPIEREN"}</button>
            </div>
          </div>
          <pre id="asc-pre" style="margin:0;padding:14px;overflow-x:auto;border-radius:12px;border:1px solid var(--border);background:rgba(2,8,6,.85);color:var(--green);font-family:Consolas,monospace;font-size:clamp(8px,1.5vw,13px);line-height:1.15;text-shadow:0 0 10px rgba(var(--green-rgb),.4)"></pre>
        `;
        root.querySelectorAll(".asc-st").forEach(b => b.addEventListener("click", () => {
          root.dataset.style = b.dataset.st;
          root.querySelectorAll(".asc-st").forEach(x => x.classList.toggle("active", x === b));
          this.update(root, ctx);
        }));
        root.querySelector("#asc-copy").addEventListener("click", () => {
          const txt = root.querySelector("#asc-pre").textContent;
          if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
          ctx.toast({ icon: "⌨", kicker: "ASCII", title: isEn ? "Copied!" : "Kopiert!" });
        });
      },
      update(root, ctx) {
        const pre = root.querySelector("#asc-pre");
        if (!pre) return;
        pre.textContent = renderAsciiBanner(ctx.fmtNum(NC.state.count), root.dataset.style);
      }
    },

    // #38 PENDELWELLEN-MASCHINE
    {
      id: "pendulum_wave",
      icon: "〰",
      cat: "art",
      world: 4,
      name: { de: "Pendelwellen-Maschine", en: "Pendulum Wave Machine" },
      desc: {
        de: "12 physikalische Pendel, die über 60 Sekunden hypnotische Wellen & Synchron-Momente erzeugen.",
        en: "12 physical pendulums forming hypnotic traveling waves over a 60-second cycle."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "12-PENDULUM HARMONIC WAVE (60s CYCLE)" : "PENDELWELLEN-MASCHINE (12 PENDEL · 60-SEK.-ZYKLUS)"}</div></div>
          <div class="cosmic-canvas-wrap">
            <canvas id="pw-cv" width="720" height="260" style="display:block;width:100%;height:auto"></canvas>
          </div>
        `;
      },
      update(root) {
        if (root._pwRaf) return;
        const loop = (ts) => {
          const cv = root.querySelector("#pw-cv");
          if (!cv || NC.state.activeTabId !== "pendulum_wave" || !NC.state.meta.extrasOpen || document.hidden) {
            root._pwRaf = null; return;
          }
          const c = cv.getContext("2d");
          const W = cv.width, H = cv.height;
          const pal = getPalette();
          const t = (ts || 0) * 0.001;
          c.fillStyle = "rgba(3, 9, 8, 0.94)";
          c.fillRect(0, 0, W, H);

          const count = 12;
          for (let i = 0; i < count; i++) {
            const oscPerMin = 24 + i; // 24..35 Schwingungen pro 60s
            const omega = (2 * Math.PI * oscPerMin) / 60;
            const x = 60 + (i / (count - 1)) * (W - 120);
            const swing = Math.sin(t * omega);
            const y = 130 + swing * 95;
            c.strokeStyle = "rgba(99,255,174,0.22)";
            c.beginPath(); c.moveTo(x, 12); c.lineTo(x, y); c.stroke();
            c.fillStyle = i % 3 === 0 ? pal.gold : (i % 2 === 0 ? pal.green : pal.cyan);
            c.beginPath(); c.arc(x, y, 7.5, 0, Math.PI * 2); c.fill();
          }
          root._pwRaf = requestAnimationFrame(loop);
        };
        root._pwRaf = requestAnimationFrame(loop);
      },
      onLeave(root) {
        if (root._pwRaf) { cancelAnimationFrame(root._pwRaf); root._pwRaf = null; }
      }
    },

    // #39 NEON-KRISTALLZUCHT (PIXEL-WACHSTUM)
    {
      id: "crystal_grow",
      icon: "💎",
      cat: "art",
      world: 4,
      name: { de: "Neon-Kristallzucht", en: "Neon Crystal Growth" },
      desc: {
        de: "Ein symmetrischer Neon-Edelstein, der jede Sekunde um 1 neues Kristall-Facetten-Pixel wächst.",
        en: "A 4-axis symmetric neon gem growing by 1 new glowing crystal facet every second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "NEON CRYSTAL GROWTH (+1 FACET / SEC)" : "NEON-KRISTALLZUCHT (+1 FACETTE / SEK.)"}</div>
            <div class="controls-group">
              <span class="radar-badge" id="cr-cnt">1</span>
              <button type="button" id="cr-reset" class="capsule-btn secondary">↺ RESET</button>
            </div>
          </div>
          <div class="timer-center">
            <canvas id="cr-cv" width="340" height="340" style="width:100%;max-width:310px;height:auto;border-radius:14px;border:1px solid var(--border);background:#030908"></canvas>
          </div>
        `;
        const reset = () => {
          root._crPts = new Set(["0,0"]);
          draw();
        };
        const draw = () => {
          const cv = root.querySelector("#cr-cv");
          const c = cv.getContext("2d");
          const pal = getPalette();
          c.fillStyle = "#030908"; c.fillRect(0, 0, 340, 340);
          const step = 6;
          root._crPts.forEach(k => {
            const [x, y] = k.split(",").map(Number);
            const dist = Math.hypot(x, y);
            c.fillStyle = dist < 5 ? pal.gold : (dist < 14 ? pal.green : pal.cyan);
            [[x,y],[-x,y],[x,-y],[-x,-y],[y,x],[-y,x],[y,-x],[-y,-x]].forEach(([px, py]) => {
              c.fillRect(170 + px * step - 2, 170 + py * step - 2, step - 1, step - 1);
            });
          });
          root.querySelector("#cr-cnt").textContent = `${root._crPts.size * 4} px`;
        };
        root._growCrystal = () => {
          const arr = [...root._crPts];
          for (let tries = 0; tries < 25; tries++) {
            const pick = arr[Math.floor(Math.random() * arr.length)].split(",").map(Number);
            const dirs = [[1,0],[0,1],[1,1],[-1,0],[0,-1]];
            const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
            const nx = Math.max(0, Math.min(25, pick[0] + dx));
            const ny = Math.max(0, Math.min(25, pick[1] + dy));
            const key = `${nx},${ny}`;
            if (!root._crPts.has(key)) { root._crPts.add(key); break; }
          }
          draw();
        };
        root.querySelector("#cr-reset").addEventListener("click", reset);
        reset();
      },
      update(root, ctx, isLive) {
        if (isLive && root._growCrystal) root._growCrystal();
      }
    },

    // #40 ZEIT-SEISMOGRAPH
    {
      id: "seismograph",
      icon: "📉",
      cat: "art",
      world: 4,
      name: { de: "Zeit-Seismograph", en: "Time Seismograph" },
      desc: {
        de: "Zeichnet jede Sekunde, runde Marken & Impulse als fortlaufende Neon-Messkurve.",
        en: "Plots every second, round marks & manual pulses on a scrolling neon seismograph."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._seismo = new Array(90).fill(0);
        root._seismoPulse = 0;
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "LIVE CHRONOS SEISMOGRAPH" : "ZEIT-SEISMOGRAPH · ENDLOS-MESSKURVE"}</div>
            <button type="button" id="sm-pulse" class="capsule-btn">⚡ ${isEn ? "TRIGGER PULSE" : "IMPULS AUSLÖSEN"}</button>
          </div>
          <div class="cosmic-canvas-wrap">
            <canvas id="sm-cv" width="720" height="200" style="display:block;width:100%;height:auto"></canvas>
          </div>
        `;
        root.querySelector("#sm-pulse").addEventListener("click", () => {
          root._seismoPulse = 1;
          this.update(root, ctx, true);
        });
      },
      update(root, ctx, isLive) {
        const cv = root.querySelector("#sm-cv");
        if (!cv || !root._seismo) return;
        if (isLive) {
          const isTen = NC.state.count % 10n === 0n;
          const amp = root._seismoPulse ? 0.92 : (isTen ? 0.65 : (0.12 + Math.random() * 0.18));
          const sign = (NC.state.count % 2n === 0n) ? 1 : -1;
          root._seismo.push(amp * sign);
          root._seismo.push(-amp * 0.45 * sign);
          while (root._seismo.length > 90) root._seismo.shift();
          root._seismoPulse = 0;
        }
        const c = cv.getContext("2d");
        const W = cv.width, H = cv.height;
        const pal = getPalette();
        c.fillStyle = "rgba(3, 9, 8, 0.95)";
        c.fillRect(0, 0, W, H);
        c.strokeStyle = "rgba(99,255,174,0.12)";
        for (let y = 25; y < H; y += 25) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
        c.strokeStyle = pal.green; c.lineWidth = 2;
        c.beginPath();
        root._seismo.forEach((v, i) => {
          const x = (i / (root._seismo.length - 1)) * W;
          const y = H / 2 - v * (H * 0.42);
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        });
        c.stroke();
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
