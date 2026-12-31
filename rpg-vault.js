/* ==========================================================================
   NEON CHRONOS – Chronos RPG Paket C: Sammeln, Mysterium, Kometen & Ruhmeshalle
   9. 60-Karten-Sammelalbum · 10. 12-Kapitel-Mysterium · 11. Zeit-Kometen · 12. Ruhmeshalle
   100 % lokal, DE/EN, 0 Audiodateien, unmanipulierbarer Hauptzähler.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.rpg) return;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  // ====================
  // 9. 60 HISTORISCHE & KOSMISCHE ZEIT-KARTEN (4 SELTENHEITSSTUFEN)
  // ====================
  const CARDS = [
    // 4 LEGENDÄR (Gold)
    ["c01","🇸🇪","legendary","Der 30. Februar 1712","February 30, 1712"],
    ["c02","🧑‍🚀","legendary","Apollo 11 · Tranquility","Apollo 11 · Tranquility"],
    ["c03","⚛️","legendary","Cäsium-133 Atomuhr","Cesium-133 Atomic Clock"],
    ["c04","🌌","legendary","Einsteins Relativität","Einstein's Relativity"],
    // 8 EPISCH (Violett)
    ["c05","⚙️","epic","Antikythera-Mechanismus","Antikythera Mechanism"],
    ["c06","☀️","epic","Aztekischer Sonnenstein","Aztec Sun Stone"],
    ["c07","🔭","epic","Siderische Sternzeit","Sidereal Star Time"],
    ["c08","🔴","epic","Mars-Sol-Chronometer","Mars Sol Chronometer"],
    ["c09","⛪","epic","Gregorianische Reform 1582","Gregorian Reform 1582"],
    ["c10","🦕","epic","Holozän-Ära (12.026 HE)","Holocene Era (12,026 HE)"],
    ["c11","🔥","epic","Venus-Paradoxon (243d)","Venus Paradox (243d)"],
    ["c12","🛰️","epic","GPS-Wochen-Rollover","GPS Week Rollover"],
    // 18 SELTEN (Grün)
    ["c13","🇫🇷","rare","Dezimaluhr 10:100:100","Decimal Clock 10:100:100"],
    ["c14","🇪🇹","rare","Äthiopische 6-Uhr-Uhr","Ethiopian 6h Clock"],
    ["c15","🏔️","rare","Kathmandu UTC+5:45","Kathmandu UTC+5:45"],
    ["c16","🌟","rare","Bahá'í 19×19-Symmetrie","Bahá'í 19×19 Symmetry"],
    ["c17","🌷","rare","Nowruz-Tagundnachtgleiche","Nowruz Equinox"],
    ["c18","🧱","rare","Babylonisches Basis-60","Babylonian Base-60"],
    ["c19","🐪","rare","Klepsydra-Wasseruhr","Clepsydra Water Clock"],
    ["c20","🏛️","rare","Antike Olympiade 776 v.Chr.","Ancient Olympiad 776 BC"],
    ["c21","🌿","rare","7 Hobbit-Mahlzeiten","7 Hobbit Meal-Times"],
    ["c22","🖥️","rare","Ewiger September 1993","Eternal September 1993"],
    ["c23","🪐","rare","Jupiter-Turbo-Tag (9h55m)","Jupiter Turbo Day (9h55m)"],
    ["c24","🌙","rare","27 Vedische Mondhäuser","27 Vedic Lunar Mansions"],
    ["c25","🌋","rare","Sonnenzyklus 25","Solar Cycle 25"],
    ["c26","🧮","rare","Soroban-Himmelsperle","Soroban Heaven Bead"],
    ["c27","🌀","rare","Pendelwellen-Resonanz","Pendulum Wave Resonance"],
    ["c28","🐜","rare","Langtons Autobahn","Langton's Highway"],
    ["c29","🕰️","rare","Swatch Internet .beats","Swatch Internet .beats"],
    ["c30","💻","rare","Unix-Epoche 1970","Unix Epoch 1970"],
    // 30 GEWÖHNLICH (Cyan)
    ["c31","⏳","common","Klassische Sanduhr","Classic Hourglass"],
    ["c32","☀️","common","Schatten-Gnomon","Sundial Gnomon"],
    ["c33","🔔","common","Schiffsglocke (8 Glasen)","Ship's Bell (8 Bells)"],
    ["c34","📅","common","Schalttag 29. Februar","Leap Day Feb 29"],
    ["c35","📜","common","Julianischer Alter Stil","Julian Old Style"],
    ["c36","👑","common","Byzantinisches Neujahr","Byzantine New Year"],
    ["c37","❄️","common","Misseristal (Sumar/Vetur)","Misseristal (Sumar/Vetur)"],
    ["c38","⚙️","common","5-Tage-Farbschichtwoche","5-Day Color Shift Week"],
    ["c39","🦙","common","Inka Inti Raymi","Inca Inti Raymi"],
    ["c40","☥","common","Koptisches Nayrouz","Coptic Nayrouz"],
    ["c41","🪷","common","Vedische 60 Ghatikas","Vedic 60 Ghatikas"],
    ["c42","🏯","common","Thai 6-Stunden-Block","Thai 6-Hour Block"],
    ["c43","🏮","common","Taiwan Minguo 1912","Taiwan Minguo 1912"],
    ["c44","🦅","common","Armenisches Wandeljahr","Armenian Calendar"],
    ["c45","🇰🇷","common","Koreanisches Dangi","Korean Dangi Era"],
    ["c46","🌐","common","Weltkalender Worldsday","World Calendar Worldsday"],
    ["c47","📐","common","Hanke-Henry Xtra-Woche","Hanke-Henry Xtra Week"],
    ["c48","🔷","common","Symmetry454 (28-35-28)","Symmetry454 (28-35-28)"],
    ["c49","🕊️","common","Pax-Monat Columbus","Pax Month Columbus"],
    ["c50","📚","common","13 Denker-Monate","13 Thinker Months"],
    ["c51","🔟","common","Metrische Millidays","Metric Millidays"],
    ["c52","🌞","common","Wintersonnenwende","Winter Solstice"],
    ["c53","🏪","common","4-4-5 Retail-Quartal","4-4-5 Retail Quarter"],
    ["c54","♻️","common","14 Jahreskalender-Muster","14 Year Templates"],
    ["c55","🔢","common","Rata Die ab Jahr 1","Rata Die Since Year 1"],
    ["c56","💾","common","Excel-Phantom-Schalttag","Excel Phantom Leap Day"],
    ["c57","🎮","common","Minecraft 20-Min-Tag","Minecraft 20-Min Day"],
    ["c58","💯","common","100-Tage-Hekatontade","100-Day Hekatontad"],
    ["c59","🌾","common","Eisheilige & Siebenschläfer","Ice Saints & Weather Lore"],
    ["c60","🌳","common","Keltische Ogham-Runen","Celtic Ogham Runes"]
  ].map(([id, icon, rarity, de, en]) => ({ id, icon, rarity, de, en }));

  const DUST_VALUE = { common: 10, rare: 25, epic: 60, legendary: 150 };
  let cardFilter = "all";
  let lastPull = null;

  function pickRandomCard() {
    const roll = Math.random();
    let rarity = "common";
    if (roll < 0.06) rarity = "legendary";
    else if (roll < 0.22) rarity = "epic";
    else if (roll < 0.52) rarity = "rare";
    const pool = CARDS.filter(c => c.rarity === rarity);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function openBoosterPack() {
    const r = NC.rpg.ensureData();
    if (r.boosters < 1) return null;
    r.boosters -= 1;
    const pull = [];
    for (let i = 0; i < 3; i++) {
      const card = pickRandomCard();
      const isNew = !r.cards[card.id];
      if (isNew) {
        r.cards[card.id] = 1;
      } else {
        r.cards[card.id] = (r.cards[card.id] || 1) + 1;
        r.dust += DUST_VALUE[card.rarity] || 10;
      }
      pull.push({ card, isNew, dustGain: isNew ? 0 : DUST_VALUE[card.rarity] });
    }
    if (Object.keys(r.cards).length >= 60 && !r.trophies.cards_60) {
      r.trophies.cards_60 = Date.now();
      NC.rpg.addRewards({ xp: 400, stars: 60, silent: true });
      NC.rpg.triggerTriumph("cards_60", {
        icon: "🃏",
        titleKey: "triumph_cards_60_t",
        descKey: "triumph_cards_60_d",
        rewardKey: "triumph_cards_60_r"
      });
    }
    NC.rpg.addRewards({ xp: 20, seasonXp: 20, silent: true });
    NC.storage.save();
    return pull;
  }

  function buyBoosterWithEssence() {
    const r = NC.rpg.ensureData();
    if (r.essence < 20) return false;
    r.essence -= 20;
    r.boosters += 1;
    NC.storage.save();
    return true;
  }

  function craftMissingCard() {
    const r = NC.rpg.ensureData();
    if (r.dust < 60) return null;
    const missing = CARDS.filter(c => !r.cards[c.id]);
    if (!missing.length) return null;
    r.dust -= 60;
    const chosen = missing[Math.floor(Math.random() * missing.length)];
    r.cards[chosen.id] = 1;
    if (Object.keys(r.cards).length >= 60 && !r.trophies.cards_60) {
      r.trophies.cards_60 = Date.now();
      NC.rpg.addRewards({ xp: 400, stars: 60, silent: true });
      NC.rpg.triggerTriumph("cards_60", {
        icon: "🃏",
        titleKey: "triumph_cards_60_t",
        descKey: "triumph_cards_60_d",
        rewardKey: "triumph_cards_60_r"
      });
    }
    NC.storage.save();
    return chosen;
  }

  function renderCards(host) {
    const r = NC.rpg.ensureData();
    const isEn = NC.i18n && NC.i18n.getLang() === "en";
    const ownedCount = Object.keys(r.cards).length;

    host.innerHTML = `
      <div class="sub-head">
        <div class="sub-title">${tr("rpg_cd_title")} (${ownedCount} / 60)</div>
        <span class="radar-badge">${tr("rpg_cd_dust", { n: r.dust })}</span>
      </div>
      <p class="mod-card-desc" style="margin-bottom:10px">${ownedCount >= 60 ? tr("rpg_cd_complete") : tr("rpg_cd_desc")}</p>
      <div class="rpg-card-actions">
        <button type="button" id="cd-open-btn" class="capsule-btn" ${r.boosters < 1 ? "disabled" : ""}>${tr("rpg_cd_open_pack", { n: r.boosters })}</button>
        <button type="button" id="cd-buy-btn" class="capsule-btn secondary">${tr("rpg_cd_buy_pack")}</button>
        <button type="button" id="cd-craft-btn" class="capsule-btn secondary" ${r.dust < 60 || ownedCount >= 60 ? "disabled" : ""}>${tr("rpg_cd_craft")}</button>
      </div>
      <div id="cd-pull-box"></div>
      <div class="filter-row" id="cd-filters" style="margin:12px 0"></div>
      <div class="rpg-cards-grid" id="cd-grid"></div>
    `;

    host.querySelector("#cd-open-btn").addEventListener("click", () => {
      const pull = openBoosterPack();
      if (pull) { lastPull = pull; NC.rpgHub.renderHub(); }
    });
    host.querySelector("#cd-buy-btn").addEventListener("click", () => {
      if (buyBoosterWithEssence()) NC.rpgHub.renderHub();
      else if (NC.ui) NC.ui.showToast({ icon: "⚡", kicker: tr("rpg_essence_lbl"), title: tr("rpg_sk_no_ess") });
    });
    host.querySelector("#cd-craft-btn").addEventListener("click", () => {
      const c = craftMissingCard();
      if (c) {
        lastPull = [{ card: c, isNew: true, dustGain: 0 }];
        if (NC.ui) NC.ui.showToast({ icon: c.icon, kicker: tr("rpg_cd_r_" + c.rarity), title: tr("rpg_cd_crafted_toast", { name: isEn ? c.en : c.de }), gold: c.rarity === "legendary" });
        NC.rpgHub.renderHub();
      }
    });

    if (lastPull && lastPull.length) {
      const pb = host.querySelector("#cd-pull-box");
      pb.className = "rpg-pull-banner";
      pb.innerHTML = `<div class="sub-title" style="margin-bottom:8px;color:var(--gold)">${tr("rpg_cd_pack_res")}</div>
        <div class="rpg-pull-row">${lastPull.map(p => `
          <div class="rpg-card-tile owned r-${p.card.rarity}">
            <div class="rpg-card-ico">${p.card.icon}</div>
            <div class="rpg-card-nm">${isEn ? p.card.en : p.card.de}</div>
            <div class="rpg-card-tag">${p.isNew ? tr("rpg_cd_new") : tr("rpg_cd_dup", { dust: p.dustGain })}</div>
          </div>
        `).join("")}</div>`;
    }

    const fBar = host.querySelector("#cd-filters");
    [
      ["all", tr("rpg_cd_f_all")],
      ["owned", `${tr("rpg_cd_f_owned")} (${ownedCount})`],
      ["missing", `${tr("rpg_cd_f_missing")} (${60 - ownedCount})`],
      ["legendary", tr("rpg_cd_f_legendary")]
    ].forEach(([fid, lbl]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter-chip" + (cardFilter === fid ? " active" : "");
      b.textContent = lbl;
      b.addEventListener("click", () => { cardFilter = fid; NC.rpgHub.renderHub(); });
      fBar.appendChild(b);
    });

    const RARITY_ORDER = { common: 1, rare: 2, epic: 3, legendary: 4 };
    const grid = host.querySelector("#cd-grid");
    const list = CARDS.filter(c => {
      if (cardFilter === "owned") return Boolean(r.cards[c.id]);
      if (cardFilter === "missing") return !r.cards[c.id];
      if (cardFilter === "legendary") return c.rarity === "legendary";
      return true;
    }).sort((a, b) => (RARITY_ORDER[a.rarity] || 9) - (RARITY_ORDER[b.rarity] || 9));
    for (const c of list) {
      const owned = Boolean(r.cards[c.id]);
      const tile = document.createElement("div");
      tile.className = `rpg-card-tile ${owned ? "owned" : "locked"} r-${c.rarity}`;
      tile.innerHTML = `
        <div class="rpg-card-ico">${owned ? c.icon : "❔"}</div>
        <div class="rpg-card-nm">${owned ? (isEn ? c.en : c.de) : "???"}</div>
        <div class="rpg-card-tag">${tr("rpg_cd_r_" + c.rarity)}</div>
      `;
      grid.appendChild(tile);
    }
  }

  // ====================
  // 10. DAS CHRONOS-MYSTERIUM (12-KAPITEL-SCHNITZELJAGD QUER DURCH 200 MODULE)
  // ====================
  const MYSTERY_CHAPTERS = [
    {
      id: 1, clueMod: "cal_swedish_1712",
      de: ["Kapitel 1: In unseren historischen Kalendern versteckt sich ein Datum, das eigentlich gar nicht existieren dürfte – der 30. Februar 1712! Welches europäische Land hat dieses Kuriosum hervorgebracht?", ["Schweden", "Italien", "Spanien", "Polen"], 0],
      en: ["Chapter 1: Hidden in our historical calendars is an impossible date – February 30, 1712! Which European country created this quirk?", ["Sweden", "Italy", "Spain", "Poland"], 0]
    },
    {
      id: 2, clueMod: "cal_venus_mercury",
      de: ["Kapitel 2: Tief im Sonnensystem gibt es eine Welt, auf der die Sonne im Westen aufgeht und eine einzelne Umdrehung länger dauert als ihr ganzes Jahr. Welcher Planet ist gemeint?", ["Venus", "Mars", "Neptun", "Jupiter"], 0],
      en: ["Chapter 2: In our Solar System lies a world where the sun rises in the west and one spin lasts longer than an entire year. Which planet is it?", ["Venus", "Mars", "Neptune", "Jupiter"], 0]
    },
    {
      id: 3, clueMod: "cal_ethiopian",
      de: ["Kapitel 3: Ein afrikanisches Land nutzt nicht nur 13 Monate, sondern startet auch seine Tagesuhr bei Sonnenaufgang (06:00 = 00:00). Welches Land suchen wir?", ["Äthiopien", "Marokko", "Kenia", "Namibia"], 0],
      en: ["Chapter 3: One African nation not only uses 13 months, it starts its daily clock at sunrise (06:00 = 00:00). Which country is it?", ["Ethiopia", "Morocco", "Kenya", "Namibia"], 0]
    },
    {
      id: 4, clueMod: "swatch_beats",
      de: ["Kapitel 4: 1998 erfand ein Schweizer Uhrenhersteller eine Internet-Zeit ohne Zeitzonen mit genau 1.000 Einheiten pro Tag. Wie heißen diese Einheiten?", [".beats", ".ticks", ".pulses", ".chronos"], 0],
      en: ["Chapter 4: In 1998 a Swiss watchmaker created a timezone-free Internet Time with 1,000 units per day. What are they called?", [".beats", ".ticks", ".pulses", ".chronos"], 0]
    },
    {
      id: 5, clueMod: "cal_shire",
      de: ["Kapitel 5: In Tolkiens Auenland-Kalender gibt es nicht nur Nachjul und Solmath – unser Modul zählt auch zu etwas sehr Appetitlichem herunter. Wie viele Hobbit-Mahlzeiten hat ein Tag?", ["7 Mahlzeiten", "3 Mahlzeiten", "5 Mahlzeiten", "9 Mahlzeiten"], 0],
      en: ["Chapter 5: Tolkien's Shire calendar module also counts down to something delicious! How many Hobbit meals are in a day?", ["7 meals", "3 meals", "5 meals", "9 meals"], 0]
    },
    {
      id: 6, clueMod: "cal_holocene",
      de: ["Kapitel 6: Der Holozän-Kalender (HE) macht die gesamte Menschheitsgeschichte positiv, indem er eine runde Zahl zu unserem heutigen Jahr addiert. Welche Zahl wird addiert?", ["+10.000 Jahre", "+1.000 Jahre", "+5.000 Jahre", "+2.000 Jahre"], 0],
      en: ["Chapter 6: The Holocene Calendar (HE) puts all of human civilization on one positive timeline by adding a round number to our year. What number?", ["+10,000 years", "+1,000 years", "+5,000 years", "+2,000 years"], 0]
    },
    {
      id: 7, clueMod: "cal_vikram_samvat",
      de: ["Kapitel 7: Hoch im Himalaya nutzt die Hauptstadt Kathmandu eine der seltensten Zeitzonen der Welt – nicht volle oder halbe Stunden, sondern …?", ["UTC+5:45", "UTC+5:15", "UTC+6:20", "UTC+4:40"], 0],
      en: ["Chapter 7: High in the Himalayas, Kathmandu uses one of Earth's rarest time offsets – not whole or half hours, but …?", ["UTC+5:45", "UTC+5:15", "UTC+6:20", "UTC+4:40"], 0]
    },
    {
      id: 8, clueMod: "cal_eternal_sept",
      de: ["Kapitel 8: Im Internet-Kuriosum „Ewiger September“ hat ein ganz bestimmter Monat aus den 1990ern einfach nie wieder aufgehört. Welches Jahr war das?", ["1993", "1989", "1999", "2001"], 0],
      en: ["Chapter 8: In the legendary internet joke 'Eternal September', one specific month from the 1990s never ended. Which year was it?", ["1993", "1989", "1999", "2001"], 0]
    },
    {
      id: 9, clueMod: "cal_gaming_time",
      de: ["Kapitel 9: Unser Gaming-Welten-Kalender rechnet deinen Zähler in Videospiel-Tage um. Wie viele echte Minuten dauert ein voller Tag in Minecraft?", ["20 Minuten", "60 Minuten", "5 Minuten", "45 Minuten"], 0],
      en: ["Chapter 9: Our Gaming Worlds Calendar converts your counter into game days. How many real-world minutes is one full day in Minecraft?", ["20 minutes", "60 minutes", "5 minutes", "45 minutes"], 0]
    },
    {
      id: 10, clueMod: "cal_hebrew",
      de: ["Kapitel 10: Im Hebräischen Kalender wird eine Stunde traditionell in winzige „Chalakim“ geteilt. Wie viele Chalakim passen exakt in eine Stunde?", ["1.080", "600", "3.600", "1.000"], 0],
      en: ["Chapter 10: In the Hebrew Calendar, an hour is traditionally divided into tiny 'Chalakim'. How many Chalakim fit in one hour?", ["1,080", "600", "3,600", "1,000"], 0]
    },
    {
      id: 11, clueMod: "cal_tranquility",
      de: ["Kapitel 11: Der Tranquility-Kalender beginnt seine Zeitrechnung auf die Sekunde genau am 20. Juli 1969 um 20:17:40 UTC. Was geschah in jenem Augenblick?", ["Apollo-11-Mondlandung", "Erster Satellit Sputnik", "Erste E-Mail", "Start von Voyager 1"], 0],
      en: ["Chapter 11: The Tranquility Calendar begins its epoch on July 20, 1969 at 20:17:40 UTC. What happened at that exact instant?", ["Apollo 11 Moon Landing", "Sputnik launch", "First email sent", "Voyager 1 launch"], 0]
    },
    {
      id: 12, clueMod: "cal_master_compare",
      de: ["Finale – Kapitel 12: Du stehst am Ende der großen Zeitreise! Wie viele verschiedene Kalender vergleicht unser krönendes Modul #200 gleichzeitig live auf einen Blick?", ["20 Kalender", "5 Kalender", "10 Kalender", "12 Kalender"], 0],
      en: ["Finale – Chapter 12: You've reached the end of the hunt! How many calendars does our crowning Module #200 compare live side by side?", ["20 calendars", "5 calendars", "10 calendars", "12 calendars"], 0]
    }
  ];

  function renderMystery(host) {
    const r = NC.rpg.ensureData();
    const lang = NC.i18n && NC.i18n.getLang() === "en" ? "en" : "de";
    const solvedCount = Object.keys(r.mysterySolved).length;
    const nextCh = MYSTERY_CHAPTERS.find(ch => !r.mysterySolved[String(ch.id)]);

    host.innerHTML = `
      <div class="sub-head">
        <div class="sub-title">${tr("rpg_my_title")}</div>
        <span class="radar-badge">${solvedCount} / 12</span>
      </div>
      <p class="mod-card-desc" style="margin-bottom:10px">${tr("rpg_my_desc")}</p>
      <div class="year-bar-wrap" style="margin-bottom:14px"><div class="year-bar-fill" style="width:${(solvedCount / 12 * 100).toFixed(1)}%"></div></div>
      <div class="rpg-arena-box" id="my-box"></div>
    `;

    const box = host.querySelector("#my-box");
    if (!nextCh) {
      box.innerHTML = `<div class="rpg-arena-q" style="color:var(--gold)">${tr("rpg_my_all_done")}</div>`;
      return;
    }

    const data = nextCh[lang];
    const correctVal = data[1][data[2]];
    const shuffled = data[1].slice().sort((a, b) => ((a.length * 7 + nextCh.id) % 11) - ((b.length * 7 + nextCh.id) % 11));

    box.innerHTML = `
      <div class="sub-head" style="margin-bottom:8px">
        <span class="rpg-stamp-badge done">${tr("rpg_my_chapter", { n: nextCh.id })}</span>
        <button type="button" id="my-hint-btn" class="slot-mini-btn gold">${tr("rpg_my_hint_btn")}</button>
      </div>
      <div class="rpg-arena-q">${data[0]}</div>
      <div class="rpg-choice-grid" id="my-choices"></div>
      <div class="mod-card-desc" id="my-msg" style="margin-top:10px"></div>
    `;

    box.querySelector("#my-hint-btn").addEventListener("click", () => {
      NC.rpgHub.openModuleFromHub(nextCh.clueMod);
    });

    const cGrid = box.querySelector("#my-choices");
    const msgEl = box.querySelector("#my-msg");
    shuffled.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rpg-choice-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (opt === correctVal) {
          r.mysterySolved[String(nextCh.id)] = Date.now();
          r.mysteryChapter = Object.keys(r.mysterySolved).length;
          const isFinal = r.mysteryChapter >= 12;
          if (isFinal) r.trophies.mystery_master = Date.now();
          NC.rpg.addRewards({
            xp: isFinal ? 250 : 60,
            essence: isFinal ? 80 : 20,
            stars: isFinal ? 50 : 5,
            seasonXp: 45,
            boosters: isFinal ? 3 : 1
          });
          if (isFinal) {
            NC.rpg.triggerTriumph("mystery_12", {
              icon: "🕵️",
              titleKey: "triumph_mystery_12_t",
              descKey: "triumph_mystery_12_d",
              rewardKey: "triumph_mystery_12_r"
            });
          } else if (NC.ui) {
            NC.ui.showToast({
              icon: "🕵️",
              kicker: tr("rpg_my_chapter", { n: nextCh.id }),
              title: tr("rpg_my_solved_ok", { n: nextCh.id }),
              gold: true
            });
          }
          NC.rpgHub.renderHub();
        } else {
          msgEl.style.color = "#ff9aa2";
          msgEl.textContent = tr("rpg_my_wrong");
        }
      });
      cGrid.appendChild(btn);
    });
  }

  // ====================
  // 11. SELTENE ZEIT-KOMETEN & SCHATZ-KAPSELN (LIVE-EVENTS AUF DEM COCKPIT)
  // ====================
  let cometLoopTimer = null;
  let activeCometEl = null;

  function removeActiveComet() {
    if (activeCometEl && activeCometEl.remove) activeCometEl.remove();
    activeCometEl = null;
  }

  function spawnTimeComet(force = false) {
    if (!NC.state || !NC.state.meta || !NC.state.meta.gamingMode) return false;
    const r = NC.rpg.ensureData();
    if (!force && !r.cometsEnabled) return false;
    if (typeof document === "undefined" || !document.body) return false;
    if (!force && (document.body.classList.contains("focus-mode") || document.body.classList.contains("module-stage-mode"))) return false;
    if (activeCometEl) return false;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "rpg-comet-orb";
    btn.textContent = tr("rpg_cm_orb_lbl");
    btn.style.top = (14 + Math.floor(Math.random() * 24)) + "%";
    btn.addEventListener("click", () => {
      removeActiveComet();
      const gotBooster = Math.random() < 0.35;
      r.cometsCaught = (r.cometsCaught || 0) + 1;
      if (NC.rpg && NC.rpg.recordTimeCatch) NC.rpg.recordTimeCatch("comet");
      if (r.cometsCaught >= 5 && !r.trophies.comet_5) r.trophies.comet_5 = Date.now();
      if (r.cometsCaught >= 20 && !r.trophies.comet_20) r.trophies.comet_20 = Date.now();
      NC.rpg.addRewards({ xp: 25, essence: 15, stars: 3, seasonXp: 25, boosters: gotBooster ? 1 : 0 });
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({
          icon: "☄️",
          kicker: tr("rpg_ov_comets_t"),
          title: tr("rpg_cm_caught_toast", { xp: 25, ess: 15, st: 3, extra: gotBooster ? " +1 🃏!" : "" }),
          gold: gotBooster
        });
      }
      const modal = document.getElementById("rpg-modal");
      if (modal && modal.classList.contains("open")) NC.rpgHub.renderHub();
    });

    document.body.appendChild(btn);
    activeCometEl = btn;
    setTimeout(() => {
      if (activeCometEl === btn) removeActiveComet();
    }, 9500);
    return true;
  }

  function startCometScheduler() {
    if (cometLoopTimer || typeof setInterval === "undefined") return;
    cometLoopTimer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      if (!NC.state || !NC.state.meta || !NC.state.meta.gamingMode) return;
      const r = NC.rpg.ensureData();
      if (!r.cometsEnabled) return;
      // Ausbalancierte Rarität: im Schnitt etwa alle ~12,5 Minuten (20 % Chance alle 150 Sek.)
      if (Math.random() < 0.2) spawnTimeComet(false);
    }, 150000);
  }

  // ====================
  // 12. PERSÖNLICHE RUHMESHALLE & SCHATZKAMMER (INKL. QUANTEN-SPLITTER!)
  // ====================
  function renderHallOfFame(host) {
    const r = NC.rpg.ensureData();
    const relicsMap = (NC.state.meta && NC.state.meta.relics) || {};
    const allRelics = (NC.config && NC.config.ANOMALY_RELICS) || [];
    const relicsDone = Object.keys(relicsMap).length;
    const trophyEntries = Object.entries(r.trophies || {});

    host.innerHTML = `
      <div class="sub-head"><div class="sub-title">${tr("rpg_hl_title")}</div><span class="radar-badge">🏆 ${trophyEntries.length} · 🔮 ${relicsDone}/${allRelics.length}</span></div>
      <p class="mod-card-desc" style="margin-bottom:12px">${tr("rpg_hl_desc")}</p>

      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("rpg_hl_sec_inv")}</div>
        <ul class="changelog-ul" style="margin-bottom:10px">
          <li>${tr("rpg_hl_inv_ess")}</li>
          <li>${tr("rpg_hl_inv_stars")}</li>
          <li>${tr("rpg_hl_inv_boost")}</li>
          <li>${tr("rpg_hl_inv_relics")}</li>
        </ul>
        <button type="button" id="hl-shop-btn" class="slot-mini-btn gold">${tr("rpg_hl_go_shop")}</button>
      </div>

      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("rpg_hl_sec_relics")} (${relicsDone} / ${allRelics.length})</div>
        <p class="mod-card-desc" style="margin-bottom:10px;color:var(--cyan)">${tr("rpg_hl_relics_explain", { pct: NC.rpg.getRelicXpBonusPct ? NC.rpg.getRelicXpBonusPct() : relicsDone * 2 })}</p>
        <div class="rpg-relics-grid" id="hl-relics"></div>
        <div class="rpg-relic-detail" id="hl-relic-detail" role="status" aria-live="polite"></div>
      </div>

      <div class="rpg-vault-sec" id="hl-aeon-sec" style="display:${r.aeon && r.aeon.unlocked ? "block" : "none"}">
        <div class="rpg-vault-sec-t">${tr("aeon_sec_title")} (${Object.keys((r.aeon && r.aeon.found) || {}).length} / 100)</div>
        <p class="mod-card-desc" style="margin-bottom:10px;color:var(--cyan)">${tr("aeon_sec_desc", { pct: NC.rpg.getAeonEssenceBonusPct ? NC.rpg.getAeonEssenceBonusPct() : 0 })}</p>
        <div class="aeon-stats-strip" id="hl-aeon-stats"></div>
        <div class="aeon-epochs-grid" id="hl-aeon-epochs"></div>
      </div>

      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("rpg_hl_sec_trophies")} (${trophyEntries.length})</div>
        <div class="rpg-relics-grid" id="hl-trophies"></div>
      </div>

      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("rpg_hl_sec_comets")} · ${tr("rpg_ov_comets_s", { n: r.cometsCaught })}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">
          <button type="button" id="hl-comet-toggle" class="capsule-btn ${r.cometsEnabled ? "" : "secondary"}">${r.cometsEnabled ? tr("rpg_cm_toggle_on") : tr("rpg_cm_toggle_off")}</button>
          <button type="button" id="hl-comet-test" class="capsule-btn secondary">${tr("rpg_cm_spawn_test")}</button>
        </div>
      </div>

      ${NC.mascots ? `
      <div class="rpg-vault-sec" id="hl-mascot-sec">
        <div class="rpg-vault-sec-t">${tr("mascot_sec_title")} · ${tr("mascot_stat_sub", { n: NC.mascots.getStats().novaCaught, p: NC.mascots.getStats().pikoCaught })}</div>
        <p class="mod-card-desc" style="margin-bottom:8px">${tr("mascot_sec_desc")}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">
          <button type="button" id="hl-mascot-toggle" class="capsule-btn ${NC.mascots.getStats().enabled ? "" : "secondary"}">${NC.mascots.getStats().enabled ? tr("mascot_toggle_on") : tr("mascot_toggle_off")}</button>
          <button type="button" id="hl-mascot-nova" class="capsule-btn secondary">${tr("mascot_test_nova")}</button>
          <button type="button" id="hl-mascot-piko" class="capsule-btn secondary">${tr("mascot_test_piko")}</button>
        </div>
      </div>
      ` : ""}
    `;

    host.querySelector("#hl-shop-btn").addEventListener("click", () => {
      if (NC.ui && NC.ui.openStarShop) NC.ui.openStarShop();
      else NC.rpgHub.openModuleFromHub("shop");
    });

    const relGrid = host.querySelector("#hl-relics");
    const relDetail = host.querySelector("#hl-relic-detail");
    const locale = NC.i18n.getLang() === "en" ? "en-GB" : "de-DE";
    for (const rel of allRelics) {
      const ts = relicsMap[rel.id];
      const box = document.createElement("button");
      box.type = "button";
      box.className = "rpg-trophy-tile rpg-relic-tile" + (ts ? " owned" : "");
      box.innerHTML = `<span class="rpg-tr-main"><span class="rpg-tr-ico">${ts ? rel.icon : "❔"}</span><span class="rpg-tr-nm">${ts ? tr("relic_" + rel.id) : "???"}</span></span><span class="rpg-tr-tag ${ts ? "" : "locked"}">${ts ? tr("rpg_hl_relic_tag_on") : tr("rpg_hl_relic_tag_off")}</span>`;
      box.addEventListener("click", () => {
        relGrid.querySelectorAll(".rpg-relic-tile.selected").forEach(el => el.classList.remove("selected"));
        box.classList.add("selected");
        if (relDetail) {
          if (ts) {
            const dStr = typeof ts === "number" ? new Date(ts).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" }) : "–";
            relDetail.textContent = tr("rpg_hl_relic_info_on", { icon: rel.icon, name: tr("relic_" + rel.id), date: dStr });
          } else {
            relDetail.textContent = tr("rpg_hl_relic_info_off");
          }
          relDetail.classList.add("open");
        }
      });
      relGrid.appendChild(box);
    }

    // 100-Äonen-Archiv Statistik & 10 Epochen (ab 12/12 Basis-Relikten!)
    if (r.aeon && r.aeon.unlocked) {
      const st = r.aeon.stats || {};
      const fastStr = st.fastestMs ? (st.fastestMs / 1000).toFixed(2) : "–";
      const bonusPct = NC.rpg.getAeonEssenceBonusPct ? NC.rpg.getAeonEssenceBonusPct() : 0;
      const statsWrap = host.querySelector("#hl-aeon-stats");
      if (statsWrap) {
        statsWrap.innerHTML = `
          <span class="rpg-cur-pill">${tr("aeon_stat_tot", { n: st.totalCaught || 0 })}</span>
          <span class="rpg-cur-pill cyan">${tr("aeon_stat_br", { c: st.commonCaught || 0, r: st.rareCaught || 0, l: st.legendaryCaught || 0 })}</span>
          <span class="rpg-cur-pill gold">${tr("aeon_stat_fast", { sec: fastStr })}</span>
          <span class="rpg-cur-pill violet">${tr("aeon_stat_bonus", { pct: bonusPct })}</span>
        `;
      }
      const epWrap = host.querySelector("#hl-aeon-epochs");
      if (epWrap) {
        for (const ep of NC.rpg.AEON_EPOCHS) {
          const got = ep.ids.filter(id => r.aeon.found[id]).length;
          const isDone = got === 10;
          const card = document.createElement("div");
          card.className = "aeon-ep-card" + (isDone ? " done" : "");
          card.innerHTML = `
            <div class="aeon-ep-head">
              <span>${tr(ep.key)}</span>
              <span class="rpg-stamp-badge ${isDone ? "done" : ""}">${isDone ? tr("aeon_ep_done") : `${got} / 10`}</span>
            </div>
            <div class="aeon-dots">${ep.ids.map((id, idx) => `<span class="aeon-dot ${idx === 9 ? "master" : ""} ${r.aeon.found[id] ? "got" : ""}"></span>`).join("")}</div>
          `;
          epWrap.appendChild(card);
        }
      }
    }

    const trGrid = host.querySelector("#hl-trophies");
    if (!trophyEntries.length) {
      trGrid.innerHTML = `<div class="mod-card-desc">${tr("rpg_hl_no_trophies")}</div>`;
    } else {
      for (const [tid] of trophyEntries) {
        const box = document.createElement("div");
        box.className = "rpg-trophy-tile owned";
        let icon = "🏆", label = tid;
        if (tid.startsWith("crown_")) { icon = "👑"; label = tr("mod_cat_" + tid.slice(6)); }
        else if (tid.startsWith("cal_")) { icon = "🛂"; label = tr("rpg_cal_" + tid.slice(4)); }
        else if (tid.startsWith("tower_")) { icon = "🗼"; label = tr("rpg_tw_floor", { n: tid.slice(6) }); }
        else if (tid.startsWith("boss_")) {
          const b = NC.rpgArena && NC.rpgArena.BOSSES.find(x => x.id === tid.slice(5));
          icon = b ? b.icon : "⚡"; label = b ? tr(b.nameKey) : tid;
        }
        else if (tid === "skill_master_aura") { icon = "🌟"; label = tr("rpg_sk_cos_aura_n"); }
        else if (tid === "skills_all_9") { icon = "🌳"; label = tr("rpg_sk_title"); }
        else if (tid === "cards_60") { icon = "🃏"; label = tr("rpg_cd_title"); }
        else if (tid === "mystery_master") { icon = "🕵️"; label = tr("rpg_my_title"); }
        else if (tid === "relics_12_master") { icon = "🔮"; label = "12/12 Relikte"; }
        else if (tid === "aeon_100_eternal") { icon = "♾️"; label = tr("rpg_ov_aeon_t"); }
        else if (tid.startsWith("aeon_ep_")) { icon = "✨"; label = tr(tid); }
        else if (tid === "explorer_200") { icon = "🧭"; label = tr("rpg_ov_explorer_t"); }
        else if (tid === "cal_grandmaster_64") { icon = "🛂"; label = tr("rpg_ov_caltour_t"); }
        else if (tid === "pet_avatar_5") { icon = "🐉"; label = tr("rpg_pet_evo_5"); }
        else if (tid === "mascot_crew") { icon = "🤖"; label = tr("mascot_trophy_crew"); }
        else if (tid.startsWith("comet_")) { icon = "☄️"; label = `${tr("rpg_ov_comets_t")} (${tid.slice(6)}+)`; }
        else if (tid.startsWith("season_")) { icon = "🗓️"; label = `Saison ${tid.slice(7)}`; }
        box.innerHTML = `<span class="rpg-tr-ico">${icon}</span><span class="rpg-tr-nm">${label}</span>`;
        trGrid.appendChild(box);
      }
    }

    host.querySelector("#hl-comet-toggle").addEventListener("click", () => {
      r.cometsEnabled = !r.cometsEnabled;
      if (!r.cometsEnabled) removeActiveComet();
      NC.storage.save();
      NC.rpgHub.renderHub();
    });
    host.querySelector("#hl-comet-test").addEventListener("click", () => {
      NC.rpgHub.closeHub();
      spawnTimeComet(true);
    });
    if (NC.mascots) {
      const mTog = host.querySelector("#hl-mascot-toggle");
      const mNova = host.querySelector("#hl-mascot-nova");
      const mPiko = host.querySelector("#hl-mascot-piko");
      if (mTog) mTog.addEventListener("click", () => { NC.mascots.toggleEnabled(); NC.rpgHub.renderHub(); });
      if (mNova) mNova.addEventListener("click", () => { NC.rpgHub.closeHub(); NC.mascots.spawnMascot("nova", true); });
      if (mPiko) mPiko.addEventListener("click", () => { NC.rpgHub.closeHub(); NC.mascots.spawnMascot("piko", true); });
    }
  }

  // Alle 3 Paket-C-Reiter im zentralen Game-Hub registrieren + Kometen-Planer starten!
  NC.rpg.registerTab({ id: "cards",   labelKey: "rpg_tab_cards",   render: renderCards });
  NC.rpg.registerTab({ id: "mystery", labelKey: "rpg_tab_mystery", render: renderMystery });
  NC.rpg.registerTab({ id: "hall",    labelKey: "rpg_tab_hall",    render: renderHallOfFame });
  startCometScheduler();

  NC.rpgVault = {
    CARDS,
    MYSTERY_CHAPTERS,
    openBoosterPack,
    buyBoosterWithEssence,
    craftMissingCard,
    spawnTimeComet,
    removeActiveComet
  };
})(window.NeonChronos = window.NeonChronos || {});
