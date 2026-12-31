/* ==========================================================================
   NEON CHRONOS – Datenschrauber-Crew: Nova & Piko (Weg A · Optional & Modular)
   Komplett eigenständig & rückstandslos entfernbar:
   Zum Entfernen einfach mascots.js, nova.png, piko.png löschen + <script>-Zeile
   in index.html entfernen.
   ========================================================================== */
(function (NC) {
  "use strict";

  // Zweisprachige Texte direkt hier registrieren (100 % eigenständig!)
  NC.langs = NC.langs || { de: {}, en: {} };
  Object.assign(NC.langs.de, {
    mascot_sec_title: "🤖 NOVA & PIKO (DATENSCHRAUBER-CREW)",
    mascot_sec_desc: "Als kleine Rarität (nur am Desktop & Tablet, ca. 1× pro Stunde alle 35–65 Min.) queren Nova oder Piko kreuz & quer den sichtbaren Bildschirm! Klicke sie beim zufälligen Erscheinen an für +35 XP, +10 ⚡, +5 ★ & 25 % Chance auf +1 🃏 Booster (Test-Läufe geben keine Punkte).",
    mascot_stat_row: "🤖 Nova & Piko (Datenschrauber-Crew)",
    mascot_stat_sub: "✨ Nova: {n} · 🤖 Piko: {p}",
    mascot_toggle_on: "🤖 NOVA & PIKO: AN",
    mascot_toggle_off: "🤖 NOVA & PIKO: AUS",
    mascot_test_nova: "✨ NOVA TESTEN",
    mascot_test_piko: "🤖 PIKO TESTEN",
    mascot_trophy_crew: "Datenschrauber-Crew (Nova & Piko)",
    mascot_kicker: "DATENSCHRAUBER-CREW GEFANGEN!",
    mascot_test_kicker: "TEST-VORSCHAU (OHNE PUNKTE)",
    mascot_test_desc: "Nur Vorschau – Punkte, Zeitfänge & Belohnungen gibt es ausschließlich beim zufälligen Erscheinen!",
    mascot_caught_nova: "Nova erwischt! +35 XP · +10 ⚡ · +5 ★{extra}",
    mascot_caught_piko: "Piko erwischt! +35 XP · +10 ⚡ · +5 ★{extra}",
    mascot_aria_nova: "Nova anklicken für Sonder-Belohnung!",
    mascot_aria_piko: "Piko anklicken für Sonder-Belohnung!",
    mascot_q_nova_0: "Jede Sekunde zählt – weiter so! ✨",
    mascot_q_nova_1: "Liebe Grüße von Nova & dem Datenschrauber! 💜",
    mascot_q_nova_2: "Wow, du bist blitzschnell! Schnapp dir die Sterne! ★",
    mascot_q_nova_3: "Die Zeit steht niemals still – bis bald! ⏱️",
    mascot_q_piko_0: "Biep-Bop! Gruß vom Datenschrauber! 🤖",
    mascot_q_piko_1: "System-Scan: Du bist ein echter Zeit-Profi! ⚡",
    mascot_q_piko_2: "Klick-Treffer! Hier sind Chronos-Sterne für dich! ★",
    mascot_q_piko_3: "Biep! Ich drehe meine Runde durch NEON CHRONOS! 🚀"
  });

  Object.assign(NC.langs.en, {
    mascot_sec_title: "🤖 NOVA & PIKO (DATENSCHRAUBER CREW)",
    mascot_sec_desc: "A rare cameo (Desktop & Tablet only, about once per hour every 35–65 min): Nova or Piko crosses the visible screen! Click them on random sightings for +35 XP, +10 ⚡, +5 ★ & a 25% chance at +1 🃏 Booster (test runs award no points).",
    mascot_stat_row: "🤖 Nova & Piko (Datenschrauber Crew)",
    mascot_stat_sub: "✨ Nova: {n} · 🤖 Piko: {p}",
    mascot_toggle_on: "🤖 NOVA & PIKO: ON",
    mascot_toggle_off: "🤖 NOVA & PIKO: OFF",
    mascot_test_nova: "✨ TEST NOVA",
    mascot_test_piko: "🤖 TEST PIKO",
    mascot_trophy_crew: "Datenschrauber Crew (Nova & Piko)",
    mascot_kicker: "DATENSCHRAUBER CREW CAUGHT!",
    mascot_test_kicker: "TEST PREVIEW (NO REWARDS)",
    mascot_test_desc: "Preview only – points, Time Catches & rewards only count on random sightings!",
    mascot_caught_nova: "Caught Nova! +35 XP · +10 ⚡ · +5 ★{extra}",
    mascot_caught_piko: "Caught Piko! +35 XP · +10 ⚡ · +5 ★{extra}",
    mascot_aria_nova: "Click Nova for a special reward!",
    mascot_aria_piko: "Click Piko for a special reward!",
    mascot_q_nova_0: "Every second counts – keep going! ✨",
    mascot_q_nova_1: "Greetings from Nova & Datenschrauber! 💜",
    mascot_q_nova_2: "Whoa, lightning fast! Grab those stars! ★",
    mascot_q_nova_3: "Time never stands still – see you soon! ⏱️",
    mascot_q_piko_0: "Beep-Boop! Greetings from Datenschrauber! 🤖",
    mascot_q_piko_1: "System scan: True Time Master detected! ⚡",
    mascot_q_piko_2: "Direct hit! Chronos Stars for you! ★",
    mascot_q_piko_3: "Beep! Patrolling through NEON CHRONOS! 🚀"
  });

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  let activeEl = null;
  let despawnTimer = null;
  let schedulerTimer = null;
  let nextSpawnAt = Date.now() + (900000 + Math.random() * 900000); // Erster zufälliger Auftritt nach 15–30 Min.
  let lastKind = null;

  function ensureMascotData() {
    if (!NC.rpg || !NC.rpg.ensureData) {
      return { enabled: true, novaCaught: 0, pikoCaught: 0 };
    }
    const r = NC.rpg.ensureData();
    if (!r.mascots || typeof r.mascots !== "object") {
      r.mascots = { enabled: true, novaCaught: 0, pikoCaught: 0 };
    }
    if (typeof r.mascots.enabled !== "boolean") r.mascots.enabled = true;
    if (!Number.isFinite(r.mascots.novaCaught) || r.mascots.novaCaught < 0) r.mascots.novaCaught = 0;
    if (!Number.isFinite(r.mascots.pikoCaught) || r.mascots.pikoCaught < 0) r.mascots.pikoCaught = 0;
    return r.mascots;
  }

  function removeActiveMascot() {
    clearTimeout(despawnTimer);
    despawnTimer = null;
    if (activeEl && activeEl.parentNode) activeEl.parentNode.removeChild(activeEl);
    activeEl = null;
  }

  function showSpeechBubble(text, x, y, kind) {
    if (typeof document === "undefined" || !document.body) return;
    const bubble = document.createElement("div");
    bubble.className = "nc-mascot-bubble " + kind;
    bubble.textContent = text;
    const safeX = Math.max(110, Math.min((window.innerWidth || 800) - 110, x));
    const safeY = Math.max(70, Math.min((window.innerHeight || 600) - 90, y - 55));
    bubble.style.left = safeX + "px";
    bubble.style.top = safeY + "px";
    document.body.appendChild(bubble);
    setTimeout(() => {
      if (bubble.parentNode) bubble.parentNode.removeChild(bubble);
    }, 3400);
  }

  function pickRandomPath() {
    // 4 abwechslungsreiche Flug-/Laufbahnen im sicher sichtbaren Bereich (14vh..78vh):
    // 0 = Links -> Rechts, 1 = Rechts -> Links, 2 = Diagonal aufwärts, 3 = Diagonal abwärts
    const mode = Math.floor(Math.random() * 4);
    const leftX = "-115px";
    const rightX = "calc(100vw + 115px)";
    const randY = (min, max) => `${Math.round(min + Math.random() * (max - min))}vh`;

    if (mode === 0) {
      const y = randY(16, 76);
      return { x0: leftX, y0: y, x1: rightX, y1: y };
    }
    if (mode === 1) {
      const y = randY(16, 76);
      return { x0: rightX, y0: y, x1: leftX, y1: y };
    }
    if (mode === 2) {
      const goRight = Math.random() < 0.5;
      return {
        x0: goRight ? leftX : rightX,
        y0: randY(64, 78),
        x1: goRight ? rightX : leftX,
        y1: randY(14, 30)
      };
    }
    const goRight = Math.random() < 0.5;
    return {
      x0: goRight ? leftX : rightX,
      y0: randY(14, 30),
      x1: goRight ? rightX : leftX,
      y1: randY(64, 78)
    };
  }

  function isSmartphone() {
    if (typeof document !== "undefined" && document.documentElement) {
      if (document.documentElement.getAttribute("data-device") === "mobile") return true;
    }
    return typeof window !== "undefined" && Number.isFinite(window.innerWidth) && window.innerWidth <= 680;
  }

  function spawnMascot(which, isTest = false) {
    if (!NC.state || !NC.state.meta || !NC.state.meta.gamingMode) return false;
    if (typeof document === "undefined" || !document.body) return false;
    if (isSmartphone()) return false;
    const m = ensureMascotData();
    if (!isTest && !m.enabled) return false;
    if (!isTest && (document.hidden || document.body.classList.contains("focus-mode") || document.body.classList.contains("module-stage-mode"))) {
      return false;
    }

    if (activeEl) {
      if (isTest) removeActiveMascot();
      else return false;
    }

    const kind = (which === "nova" || which === "piko")
      ? which
      : (lastKind === "nova" ? "piko" : (lastKind === "piko" ? "nova" : (Math.random() < 0.5 ? "nova" : "piko")));
    lastKind = kind;
    const path = pickRandomPath();

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nc-mascot-runner ${kind}`;
    btn.style.setProperty("--mx0", path.x0);
    btn.style.setProperty("--my0", path.y0);
    btn.style.setProperty("--mx1", path.x1);
    btn.style.setProperty("--my1", path.y1);
    btn.setAttribute("aria-label", tr(kind === "nova" ? "mascot_aria_nova" : "mascot_aria_piko"));

    const imgSrc = kind === "nova" ? "nova.png" : "piko.png";
    const fxMarkup = kind === "nova"
      ? `<span class="nc-hover-ring" aria-hidden="true"></span>`
      : `<span class="nc-thrusters" aria-hidden="true"><i></i><i></i></span>`;

    btn.innerHTML = `
      <span class="nc-mascot-body">
        <img src="${imgSrc}" alt="${kind === "nova" ? "Nova" : "Piko"}" class="nc-mascot-img" draggable="false">
        ${fxMarkup}
      </span>
    `;

    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect ? btn.getBoundingClientRect() : { left: 200, top: 300, width: 60 };
      const cx = e && Number.isFinite(e.clientX) && e.clientX > 0 ? e.clientX : rect.left + rect.width / 2;
      const cy = e && Number.isFinite(e.clientY) && e.clientY > 0 ? e.clientY : rect.top;

      removeActiveMascot();
      const qIdx = Math.floor(Math.random() * 4);
      showSpeechBubble(tr(`mascot_q_${kind}_${qIdx}`), cx, cy, kind);

      if (NC.effects) NC.effects.triggerBurst({ gold: !isTest, amount: isTest ? 32 : 58 });
      if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);

      // Test-Durchlauf: KEINE Punkte, KEINE Belohnungen, KEIN Zeitfang-Zähler!
      if (isTest) {
        if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({
            icon: kind === "nova" ? "✨" : "🤖",
            kicker: tr("mascot_test_kicker"),
            title: kind === "nova" ? "Nova" : "Piko",
            desc: tr("mascot_test_desc"),
            gold: false
          });
        }
        return;
      }

      nextSpawnAt = Date.now() + (2100000 + Math.random() * 1800000); // 35–65 Minuten bis zum nächsten zufälligen Auftritt

      const md = ensureMascotData();
      if (kind === "nova") md.novaCaught += 1;
      else md.pikoCaught += 1;

      const gotBooster = Math.random() < 0.25;
      if (NC.rpg) {
        const r = NC.rpg.ensureData();
        if (md.novaCaught >= 1 && md.pikoCaught >= 1 && !r.trophies.mascot_crew) {
          r.trophies.mascot_crew = Date.now();
        }
        if (NC.rpg.recordTimeCatch) NC.rpg.recordTimeCatch("mascot");
        NC.rpg.addRewards({ xp: 35, essence: 10, stars: 5, seasonXp: 25, boosters: gotBooster ? 1 : 0 });
      }

      if (NC.ui && NC.ui.showToast) {
        const extraStr = gotBooster ? " · +1 🃏 Booster!" : "";
        NC.ui.showToast({
          icon: kind === "nova" ? "✨" : "🤖",
          kicker: tr("mascot_kicker"),
          title: tr(kind === "nova" ? "mascot_caught_nova" : "mascot_caught_piko", { extra: extraStr }),
          gold: true
        });
      }
      if (NC.storage) NC.storage.save();
      const modal = document.getElementById("rpg-modal");
      if (modal && modal.classList.contains("open") && NC.rpgHub) NC.rpgHub.renderHub();
    });

    document.body.appendChild(btn);
    activeEl = btn;
    despawnTimer = setTimeout(() => {
      if (activeEl === btn) removeActiveMascot();
    }, 15800);
    return true;
  }

  function startScheduler() {
    if (schedulerTimer) return;
    schedulerTimer = setInterval(() => {
      if (Date.now() < nextSpawnAt) return;
      nextSpawnAt = Date.now() + (2100000 + Math.random() * 1800000); // 35–65 Min. (~1× pro Stunde)
      spawnMascot(null, false);
    }, 60000);
  }

  function getStats() {
    const m = ensureMascotData();
    return {
      enabled: m.enabled,
      novaCaught: m.novaCaught,
      pikoCaught: m.pikoCaught,
      total: m.novaCaught + m.pikoCaught
    };
  }

  function toggleEnabled() {
    const m = ensureMascotData();
    m.enabled = !m.enabled;
    if (!m.enabled) removeActiveMascot();
    if (NC.storage) NC.storage.save();
    return m.enabled;
  }

  startScheduler();

  NC.mascots = {
    ensureMascotData,
    getStats,
    toggleEnabled,
    spawnMascot,
    removeActiveMascot
  };
})(window.NeonChronos = window.NeonChronos || {});
