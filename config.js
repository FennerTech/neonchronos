/* ==========================================================================
   NEON CHRONOS – Zentrale Konfiguration, 30-Modul-Katalog & Shop/Relikte
   ========================================================================== */
(function (NC) {
  "use strict";

  NC.config = {
    APP_VERSION: "1.30",
    CHANGELOG: [
      {
        version: "1.30",
        date: "2027-01-02",
        badge: { de: "AKTUELL", en: "CURRENT" },
        items: {
          de: [
            "🌍 Internationale Sprach-Erkennung korrigiert: Deutschsprachige Browser (D/A/CH) starten weiterhin auf Deutsch – alle übrigen Länder weltweit starten jetzt automatisch direkt auf Englisch (zusätzlich per URL-Parameter ?lang=en oder ?lang=de direkt ansteuerbar).",
            "🌐 Willkommen-zurück-Banner übersetzt sich beim Sprachwechsel (DE ↔ EN) jetzt sofort sauber mit."
          ],
          en: [
            "🌍 Fixed international language detection: German-speaking browsers (DE/AT/CH) start in German, while all other countries worldwide now automatically start in English (also supports direct ?lang=en or ?lang=de URL parameters).",
            "🌐 Welcome-back absence banner now updates immediately when switching languages (DE ↔ EN)."
          ]
        }
      },
      {
        version: "1.29",
        date: "2027-01-02",
        items: {
          de: [
            "🔍 Großes SEO- & Sichtbarkeits-Paket für Google & Spiel-Verzeichnisse: Strukturierte Daten (Schema.org VideoGame/GameApplication), Incremental-&-Idle-Game-Metadaten (DE/EN), robots.txt, sitemap.xml, zweisprachige GitHub-README.md und speicheroptimiertes Vorschaubild (neonchronos.jpg) für blitzschnelle Link-Vorschauen."
          ],
          en: [
            "🔍 Full SEO & discoverability upgrade for search engines & game directories: Schema.org VideoGame/GameApplication metadata, bilingual Incremental & Idle Game meta tags, robots.txt, sitemap.xml, bilingual GitHub README.md, and optimized preview image (neonchronos.jpg)."
          ]
        }
      },
      {
        version: "1.28",
        date: "2027-01-01",
        items: {
          de: [
            "🔖 Aufgeräumter Browser-Tab-Titel: Bei aktiviertem „LIVE-TICKER IM BROWSER-TAB“ wird jetzt ausschließlich die aktuelle Gesamtsekundenzahl angezeigt (ideal auch bei vielen offenen Tabs) – ohne Haken erscheint sauber „NEON CHRONOS“."
          ],
          en: [
            "🔖 Cleaner browser tab title: with 'LIVE TICKER IN BROWSER TAB' enabled, the tab now shows only the pure total second count (great even with many open tabs) – unchecked, it cleanly displays 'NEON CHRONOS'."
          ]
        }
      },
      {
        version: "1.27",
        date: "2027-01-01",
        items: {
          de: [
            "⏳ Event-Countdowns & 6 weitere Module um fortlaufende Live-Sekunden erweitert: Jeder Event-Countdown zeigt jetzt prominent seine sekundengenau herunterzählende Gesamt-Sekundenzahl (z. B. 240.934 Sek.) zusätzlich zur Tages-/Stunden-Ansicht und markiert erreichte Events live in Gold.",
            "⏱️ Sekunden-Check im gesamten Projekt abgeschlossen: Auch Zeit-Fortschrittsbalken (Tag/Woche/Monat/Jahr), Feierabend- & Wochenend-Balken, Lebens-Sekunden (100-Mio.- & Milliarden-Marke), Mondphase & Himmels-Kalender (jetzt live jede Sekunde tickend!), Persönliche Ziele, Meilenstein-Leiste, Feiertags-Countdowns und Schaltjahr-Countdown zählen jetzt sekundengenau live mit!"
          ],
          en: [
            "⏳ Added continuous live total-seconds counters to Event Countdowns & 6 more modules: every Event Countdown now prominently ticks down its exact remaining seconds (e.g. 240,934 sec) alongside days/hours/minutes and turns gold automatically upon reaching 0.",
            "⏱️ Full-project live-seconds sweep: Time Progress Bars (Day/Week/Month/Year), Workday & Weekend Bars, Life Seconds (100M & Billion marks), Moon Phase & Sky Calendar (now ticking live every second!), Personal Goals, Milestone bar, Holiday Countdowns, and Leap Day Countdown all display live remaining seconds!"
          ]
        }
      },
      {
        version: "1.26",
        date: "2026-12-31",
        items: {
          de: [
            "🟠 Dezenter Schwester-Projekt-Hinweis auf „ZERO TO N“ (mit leichtem Vorschau-Thumbnail & Direkt-Link) stilvoll oberhalb des Footers ergänzt – zweisprachig DE/EN, im Fokus-Modus ausgeblendet und mobil optimiert."
          ],
          en: [
            "🟠 Added a sleek, understated sister-project showcase card for 'ZERO TO N' (with lightweight thumbnail & direct link) right above the footer – bilingual DE/EN, hidden in Focus Mode, and mobile-friendly."
          ]
        }
      },
      {
        version: "1.25",
        date: "2026-12-31",
        items: {
          de: [
            "🛡️ Großes Qualitäts-, Bugfix- & Langzeit-Balancing-Update: Endlos-Belohnungs-Lücken im 100-Etagen-Turm & bei den 4 Zeit-Bossen geschlossen, Boss-Rückkämpfe fair auf 1× belohnten Rückkampf pro Boss & Tag begrenzt (inkl. korrekter Sieges-Meldung & unbegrenztem Trainingsmodus).",
            "💾 Transfer-Code (`NC1:...`) auf 100 % Vollständigkeit erweitert (v5): Sichert und überträgt jetzt auch das komplette Spielstand-/RPG-System, Chronos-Werk, 100-Äonen-Archiv, Sammelkarten, alle 7 Ziffern-Stile, Shop-Effekte & Gaming-/Klassik-Modus (100 % abwärtskompatibel zu älteren Codes).",
            "⚖️ Feintuning für echte Langzeitmotivation: Sofortige Live-Aktualisierung der ★-Kontostand-Anzeige bei allen Stern-Gewinnen, 500-ms-Präzisions-Takt in der Takt-Schmiede, faire Baukosten für die 3 Offline-Uhrwerke sowie seltenere, spannendere Zeit-Kometen (~alle 12,5 Min., pausiert im Fokus- & Modul-Vollbild).",
            "⚡ Ladezeit & Browser-Optimierung: Paralleles `defer`-Skriptladen, Lazy-Loading für Banner-Bilder, Safari-/iOS-`-webkit-backdrop-filter`-Präfixe und aktualisiertes PWA-Manifest (200 Module)."
          ],
          en: [
            "🛡️ Major quality, bugfix & long-term balancing update: closed infinite repeat-reward exploits in the 100-Floor Tower & 4 Time Bosses, capped rewarded boss rematches to 1× per boss per day (with accurate victory toasts & unlimited practice fights).",
            "💾 Upgraded Transfer Code (`NC1:...`) to 100% completeness (v5): now preserves the full RPG Hub, Chronos Works, 100-Aeon Archive, Cards, all 7 digit styles, Star Shop visuals & Gaming/Classic mode (fully backwards-compatible with older codes).",
            "⚖️ Long-term economy polish: instant live ★ wallet updates across every star source, crisp 500 ms strike pacing in the Pulse Forge, fairer build costs for the 3 offline clockworks, and rarer Time Comets (~every 12.5 min, paused in Focus & Fullscreen stage).",
            "⚡ Speed & cross-browser polish: parallel `defer` script loading, lazy-loaded banner imagery, Safari/iOS `-webkit-backdrop-filter` prefixes, and updated PWA manifest (200 modules)."
          ]
        }
      },
      {
        version: "1.24",
        date: "2026-12-31",
        items: {
          de: [
            "⚙️ Beschreibungstext der Offline-Automatisierung im Chronos-Werk verschlankt (ohne zusätzlichen Spielhinweis – Spieler entdecken die Balance ganz von selbst)."
          ],
          en: [
            "⚙️ Streamlined the Offline Automation description in Chronos Works so players discover the progression balance naturally."
          ]
        }
      },
      {
        version: "1.23",
        date: "2026-12-31",
        items: {
          de: [
            "⚡ Takt-Schmiede komplett überarbeitet & kristallklar erklärt: Der weiße Zeiger pendelt jetzt über eine unverwüstliche Dreieckswelle dauerhaft gleichmäßig hin und her (kann nie mehr steckenbleiben!), klare „GUT“ / „★ PERFEKT“-Markierungen auf dem Balken, sofortiges Farbleuchten bei Treffern und verständliche Spielanleitung.",
            "⚙️ Offline-Automatisierung als faires Zubrot neu kalibriert: Statt übertriebener Massenproduktion liefern die 3 Uhrwerke jetzt maßvolle +2 / +4 / +6 🪙 pro Stunde (max. Stufe 5, max. 12 Std. Speicher) – ein angenehmes Zubrot, während aktives Spielen der echte Weg bleibt!"
          ],
          en: [
            "⚡ Pulse Forge overhauled & explained clearly: the white cursor now runs on a rock-solid continuous triangle wave (can never get stuck!), clear 'GOOD' / '★ PERFECT' target labels, instant track flash feedback, and plain instructions.",
            "⚙️ Rebalanced offline automation into a modest bonus: the 3 clockworks now produce a balanced +2 / +4 / +6 🪙 per hour (max Lv. 5, 12h storage cap) – a nice helper without ever replacing active play!"
          ]
        }
      },
      {
        version: "1.22",
        date: "2026-12-31",
        items: {
          de: [
            "Takt-Schmiede & Zeit-Treibhaus komplett repariert & butterweich: Der Leucht-Zeiger der Takt-Schmiede läuft jetzt sofort flüssig mit 60 FPS (auch bei Klicks auf die Bahn oder den Button, ohne jemals hängen zu bleiben), und im Zeit-Treibhaus laufen alle Balken ohne Flackern.",
            "Währungstausch (🪙 → ★) direkt in den Sternen-Shop verlagert – inklusive praktischem Schieberegler & MAX-Button zum freien Einstellen der Tauschmenge!",
            "Stets sichtbare Kontostand-Anzeige im Gaming-Modus: Oben in der Statusleiste (Desktop, Tablet & Smartphone) siehst du jetzt immer live deine ★ Chronos-Sterne (Klick → Sternen-Shop) und 🪙 Chrono-Münzen (Klick → Chronos-Werk) – im Klassik-Modus komplett ausgeblendet."
          ],
          en: [
            "Pulse Forge & Chrono Greenhouse fixed & made butter-smooth: the Pulse Forge cursor now glides immediately at 60 FPS with zero flicker or dropped clicks, and Greenhouse timers update cleanly in place.",
            "Moved Currency Exchange (🪙 → ★) directly into the Star Shop with a handy slider & MAX button to pick your exact exchange amount!",
            "Always-visible Wallet pill in Gaming Mode: live ★ Chronos Stars (click → Star Shop) and 🪙 Chrono Coins (click → Chronos Works) right in the top status bar across desktop, tablet & mobile – completely hidden in Classic Mode."
          ]
        }
      },
      {
        version: "1.21",
        date: "2026-12-31",
        items: {
          de: [
            "Klar sichtbarer Direkt-Zugang zu den Spielen: Neuer dezenter Cyan-Leucht-Button „🕹️ SPIELE“ oben neben 🎮 SPIELSTAND (auch in der mobilen Schnellleiste!) öffnet sofort das ⚙️ CHRONOS-WERK.",
            "⚙️ CHRONOS-WERK prominent an Platz 3 der Reiterleiste vorgezogen + neue Schnellstart-Leiste „🕹️ DIREKT ZU DEN SPIELEN“ in der Übersicht – und alle Spiel-Zugänge sind strikt nur im Gaming-Modus sichtbar und erreichbar!"
          ],
          en: [
            "Clear direct entry to games: new subtly glowing cyan '🕹️ GAMES' button next to 🎮 GAME HUB (and in the smartphone quick bar!) jumps straight into ⚙️ CHRONOS WORKS.",
            "Promoted ⚙️ CHRONOS WORKS to slot #3 in the tab bar + added a '🕹️ JUMP TO GAMES' quick-launch bar inside Overview – and all game entries remain strictly hidden and blocked outside Gaming Mode!"
          ]
        }
      },
      {
        version: "1.20",
        date: "2026-12-31",
        items: {
          de: [
            "Neuer Spielbereich „⚙️ CHRONOS-WERK“ im 🎮 SPIELSTAND (Paket 1): Verdiene die neue Währung 🪙 Chrono-Münzen und tausche sie in der Sterne-Wechselstube fair in ★ Chronos-Sterne (100 🪙 = +1 ★) für den Sternen-Shop um!",
            "🌱 Zeit-Treibhaus (6 Echtzeit-Pflanzen von 3 Min. bis 24 Std. auf bis zu 9 Beeten), ⚡ Takt-Schmiede (Präzisions-Taktpresse mit Combo, 2×-Fiebermodus & Upgrades) sowie ⚙️ sanfte Offline-Automatisierung (kleiner Ertrag auch bei Abwesenheit, fair begrenzt auf max. 24 Std.)."
          ],
          en: [
            "New '⚙️ CHRONOS WORKS' playground inside 🎮 GAME HUB (Package 1): earn the new 🪙 Chrono Coins currency and exchange them fairly into ★ Chronos Stars (100 🪙 = +1 ★) for the Star Shop!",
            "Includes 🌱 Chrono Greenhouse (6 real-time flora species from 3 min to 24h across up to 9 beds), ⚡ Pulse Forge (precision press with combos, 2× Overdrive Fever & upgrades), plus ⚙️ gentle offline clockwork automation (small balanced offline trickle capped at 24h)."
          ]
        }
      },
      {
        version: "1.19",
        date: "2026-12-31",
        items: {
          de: [
            "Zwei neue nostalgische Bonus-Themes im Chronos-Sternen-Shop (jetzt 41 optische Extras!): „🎞️ Retro Schwarz-Weiß“ (80 ★ – zeitloser Silberfilm- & Klassik-Monochrom-Look) und „⚙️ Steampunk (Messing & Kupfer)“ (95 ★ – viktorianisches Uhrwerk-Design mit warmem Messing- & Kupferglanz)."
          ],
          en: [
            "Two new nostalgic bonus themes in the Chronos Star Shop (now 41 visual extras!): '🎞️ Retro Monochrome' (80 ★ – timeless black-and-white vintage film look) and '⚙️ Steampunk Brass & Copper' (95 ★ – Victorian clockwork workshop palette)."
          ]
        }
      },
      {
        version: "1.18",
        date: "2026-12-31",
        items: {
          de: [
            "Riesiger Sternen-Shop-Ausbau auf 39 rein optische Personalisierungs-Extras in 10 Kategorien (mit praktischen Kategorie-Filtern im Shop!): 4 neue Bonus-Themes (Vulkan-Glut, Sakura-Neon, Tiefsee, Gold-Obsidian), 3 neue Ziffern-Stile (Nixie-Röhre, Cyber-Outline, Luxus-Chronograph), 3 Ziffern-Farbverläufe, 4 animierte Zähler-Rahmen, 3 neue Live-Hintergründe (Polarlicht, Glühwürmchen, Synthwave-Horizont), 2 Sekunden-Tick-Effekte, 3 Partikel-Formen (Sterne, Feuerwerk-Ringe, Eis-Kristalle), 3 Zeitkachel-Designs, 2 Titel-/Motto-Veredelungen sowie die Prestige-Meister-Krone (250 ★) und den Ewigen Chronos-Rahmen (450 ★)!",
            "Anleitung & Handbuch (📖 ANLEITUNG) vollständig um alle 10 Sternen-Shop-Kategorien erweitert."
          ],
          en: [
            "Massive Star Shop expansion to 39 pure visual customization extras across 10 categories (complete with category filter chips!): 4 new bonus themes (Volcano Ember, Sakura Neon, Deep Sea, Gold Obsidian), 3 new digit styles (Nixie Tube, Cyber Outline, Luxury Chronograph), 3 counter gradients, 4 animated counter frames, 3 new live backgrounds (Aurora Borealis, Fireflies, Synthwave Grid), 2 tick effects, 3 burst particle shapes (Stars, Firework Rings, Ice Crystals), 3 time-card designs, 2 title/motto finishes, plus the Prestige Master Crown (250 ★) & Eternal Chronos Frame (450 ★)!",
            "Updated the Guide & Handbook (📖 GUIDE) with complete explanations of all 10 Star Shop customization categories."
          ]
        }
      },
      {
        version: "1.17",
        date: "2026-12-31",
        items: {
          de: [
            "Langzeit-Balancing für den Chronos-Sternen-Shop & die Datenschrauber-Crew: Die Preise der 10 optischen Extras im Sternen-Shop wurden für echte Langzeitmotivation auf 50–100 ★ angepasst (bereits gekaufte Extras bleiben selbstverständlich erhalten!).",
            "Nova & Piko neu ausbalanciert (+35 XP, +10 ⚡ Essenz, +5 ★ Sterne & 25 % Chance auf +1 🃏 Gratis-Booster) und für eine ruhigere Bedienung am Smartphone automatisch auf Desktop & Tablet beschränkt."
          ],
          en: [
            "Long-term balancing for the Chronos Star Shop & Datenschrauber Crew: prices for the 10 visual shop extras were tuned to 50–100 ★ for deeper long-term progression (all previously owned items remain unlocked!).",
            "Rebalanced Nova & Piko rewards (+35 XP, +10 ⚡ Essence, +5 ★ Stars & 25% chance at +1 🃏 Free Booster) and restricted them to Desktop & Tablet for a cleaner smartphone experience."
          ]
        }
      },
      {
        version: "1.16",
        date: "2026-12-31",
        items: {
          de: [
            "Abwechslungsreiche Flug- & Laufbahnen für Nova & Piko: Beide queren nun zufällig irgendwo im sichtbaren Bereich – von links nach rechts, rechts nach links sowie diagonal auf- oder abwärts!",
            "Faires Test-System & balancierte Rarität: Test-Durchläufe über die Ruhmeshalle geben keine Punkte, Zeitfänge oder Belohnungen (nur echte zufällige Auftritte im Gaming-Modus zählen – ca. 1× pro Stunde alle 35–65 Min.)."
          ],
          en: [
            "Varied trajectories for Nova & Piko: they now cross anywhere across the visible screen – left-to-right, right-to-left, and diagonal up or down!",
            "Fair test previews & balanced rarity: Test runs from the Hall of Fame award zero points, Time Catches, or rewards (only real random sightings in Gaming Mode count – roughly once per hour every 35–65 min)."
          ]
        }
      },
      {
        version: "1.15",
        date: "2026-12-31",
        items: {
          de: [
            "Datenschrauber-Easter-Egg: Nova & Piko schauen jetzt sehr selten (alle 45–90 Min.) animiert am unteren Bildschirmrand vorbei – Nova auf ihrem leuchtenden Cyan-Hover-Ring, Piko wippend mit blauen Mini-Schubdüsen!",
            "Besondere Belohnung beim Anklicken: Charmante Sprechblase, +50 XP, +25 ⚡ Zeit-Essenz, +15 ★ Chronos-Sterne, +1 🃏 Gratis-Booster, automatische Zählung in ✦ ZEITFÄNGE, eigene Statistik-Zeile, geheime Ruhmeshallen-Trophäe sowie Test-/An-Aus-Buttons in 🏆 RUHMESHALLE (im Klassik- & Fokus-Modus unsichtbar)."
          ],
          en: [
            "Datenschrauber Easter Egg: Nova & Piko now make rare animated cameos (every 45–90 min) along the bottom edge – Nova gliding on her glowing cyan hover ring, Piko waddling with tiny blue thrusters!",
            "Special click reward: playful speech bubble, +50 XP, +25 ⚡ Time Essence, +15 ★ Chronos Stars, +1 🃏 Free Booster, automatic ✦ TIME CATCHES tracking, dedicated Statistics row, secret Hall of Fame trophy, plus Test/Toggle buttons inside 🏆 HALL OF FAME (hidden in Classic & Focus Mode)."
          ]
        }
      },
      {
        version: "1.14",
        date: "2026-12-30",
        items: {
          de: [
            "Neues Sternen-Shop-Fenster (★ SHOP): Der Chronos-Sternen-Shop öffnet sich jetzt jederzeit als eigenes, übersichtliches Popup-Fenster (Desktop 3-spaltig, Smartphone 1-spaltig mit fest klebendem „×“ oben) – dein aktuelles Modul bleibt im Hintergrund offen!",
            "Direkte „★ STERNEN-SHOP“-Buttons überall dort, wo Sterne verdient oder ausgegeben werden: in der Kopfzeile (★ SHOP), in der THEME-Leiste, bei den Hintergründen (TON), bei den Aufgaben/Challenges, im 🎮 SPIELSTAND sowie beim Klick auf jedes gesperrte 🔒 (Shop)-Extra. Der Shop bleibt zusätzlich als eines der 200 Module synchron erhalten."
          ],
          en: [
            "New Star Shop Window (★ SHOP): the Chronos Star Shop now opens anytime as its own clean modal window (3 columns on desktop, 1 column with sticky top '×' on smartphones) – keeping your active module untouched in the background!",
            "Direct '★ STAR SHOP' buttons wherever stars are earned or spent: header bar (★ SHOP), THEME drawer, AUDIO/backgrounds drawer, Daily/Weekly Challenges, 🎮 GAME HUB, and clicking any locked 🔒 (Shop) item. Also stays synced as one of the 200 modules."
          ]
        }
      },
      {
        version: "1.13",
        date: "2026-12-30",
        items: {
          de: [
            "Sternen-Shop jetzt mit 1 Klick direkt aus der THEME- & AUDIO-Leiste erreichbar: Gesperrte Ziffern-Stile (🔒 7-SEG LED, FLIP-CLOCK, RETRO CRT), Shop-Themes und Hintergrund-Effekte sind klar mit 🔒 (Shop) markiert und öffnen beim Anklicken sofort den Sternen-Shop – zusätzlich gibt es den Direkt-Button „★ STERNEN-SHOP →“ neben den Ziffern-Stilen!"
          ],
          en: [
            "1-click Star Shop jump straight from the THEME & AUDIO drawers: locked digit styles (🔒 7-SEG LED, FLIP-CLOCK, RETRO CRT), Shop themes, and background effects are now clearly tagged with 🔒 (Shop) and jump straight into the Star Shop on click – plus a direct '★ STAR SHOP →' button next to the digit styles!"
          ]
        }
      },
      {
        version: "1.12",
        date: "2026-12-30",
        items: {
          de: [
            "Dauerhaft deutlichere Hervorhebung der 5 aktiven Favoriten-Tabs sowie der 5 Tab-Plätze (Drop-Zone) im Modul-Manager – mit leuchtenden Neon-Rahmen, klarerem Kontrast und einem eigenen eingerahmten Slot-Tray."
          ],
          en: [
            "Permanently stronger visual highlight on the 5 active favorite tabs and the 5 active slot cards (drop zone) in the Module Manager – featuring crisp neon frames, brighter contrast, and a softly illuminated slot tray."
          ]
        }
      },
      {
        version: "1.11",
        date: "2026-12-30",
        items: {
          de: [
            "Neuer Gesamt-Zähler „✦ ZEITFÄNGE“ (EN: TIME CATCHES): Zählt ab sofort automatisch alles mit, was du aktiv einfängst – Zeit-Anomalien, 100-Äonen-Erscheinungen, Zeit-Kometen, Muster-Radar-Fänge sowie alle zukünftigen fangbaren Objekte!",
            "Dezent & klickbar rechts in der Muster-Radar-Leiste platziert (blitzt bei jedem Fang kurz golden auf, öffnet per Klick direkt 📊 STATISTIK, verschwindet automatisch im Klassik-Modus) und als hervorgehobene Hauptzeile in der ausführlichen Gaming-Statistik."
          ],
          en: [
            "New universal '✦ TIME CATCHES' counter: automatically tracks everything you actively catch – Time Anomalies, 100-Aeon Archive orbs, Time Comets, Pattern Radar catches, and any future catchable objects!",
            "Subtly placed on the right side of the Pattern Radar bar (flashes softly gold on every catch, clicks straight into 📊 STATISTICS, hides cleanly in Classic Mode) and featured at the top of the Detailed Gaming Statistics."
          ]
        }
      },
      {
        version: "1.10",
        date: "2026-12-30",
        items: {
          de: [
            "Deutlich besser sichtbare Modul-Tab-Leiste: Die 5 aktiven Favoriten-Tabs und „⊞ MODULE (200)“ haben nun klar abgegrenzte Neon-Kacheln, kontrastreichere Schrift sowie elegante Gold-, Grün- und Cyan-Akzente, damit man sofort erkennt, dass sich dahinter alle 200 Module verbergen."
          ],
          en: [
            "More prominent Module Tab Bar: the 5 active favorite tabs and '⊞ MODULES (200)' now feature clearly framed neon tiles, crisper label contrast, and distinct gold, green, and cyan highlights so visitors immediately spot all 200 modules."
          ]
        }
      },
      {
        version: "1.09",
        date: "2026-12-29",
        items: {
          de: [
            "Smartphone-Optimierung für Spielstand, Statistik & alle Popups: Das Schließen-„×“ klebt jetzt fest sichtbar oben am Bildschirmrand (kein Abschneiden mehr durch mobile Browser-Leisten dank 100dvh).",
            "Kompakte mobile Navigation im 🎮 SPIELSTAND: Statt 7 Reihen Tab-Buttons gibt es am Handy nun eine platzsparende 2-Zeilen-Statusleiste und ein einzelnes Auswahlfeld + 1-Klick-Button für Übersicht/Statistik – so sind alle Werte sofort ohne Scrollen sichtbar!"
          ],
          en: [
            "Smartphone overhaul for Game Hub, Statistics & all modals: the close '×' button now stays pinned cleanly at the top edge (never cut off by mobile browser toolbars thanks to 100dvh).",
            "Compact mobile navigation inside 🎮 GAME HUB: replaces 7 rows of tab buttons on phones with a slim 2-line player bar plus a single dropdown switcher & 1-tap Overview/Stats toggle so your numbers appear immediately!"
          ]
        }
      },
      {
        version: "1.08",
        date: "2026-12-29",
        items: {
          de: [
            "Echter Komplett-Reset (↺ ZURÜCKSETZEN): Löscht nach deutlicher Sicherheitsabfrage nun restlos den gesamten Spiel- und Zählerstand aus dem Browser-Speicher (Zähler, Statistiken, Level/XP, Sammelkarten, Relikte, 100-Äonen-Archiv, Turm, Bosse, Erfolge, Zeitkapseln, Ziele & Einstellungen) und startet NEON CHRONOS sauber bei 0 neu."
          ],
          en: [
            "True Full Factory Reset (↺ RESET): After a clear confirmation prompt, now completely wipes all saved game & counter data from localStorage (counter, statistics, Level/XP, collectible cards, Relics, 100-Aeon Archive, Tower, Bosses, achievements, time capsules, goals & settings) and restarts NEON CHRONOS fresh from 0."
          ]
        }
      },
      {
        version: "1.07",
        date: "2026-12-29",
        items: {
          de: [
            "Das 100-Äonen-Archiv (Phase II ab 12/12 Basis-Relikten): Langzeit-Fangjagd über ~1–1,5 Jahre (alle 20–30 Min.) mit 100 kosmischen Fragmenten in 10 Epochen (🟢 Äonen-Splitter 81 %, 🔵 Phasen-Kristalle 18 % & 🟡 Legendäre Singularitäts-Kerne 1 % für die 10 Meister-Artefakte).",
            "Imposante Groß-Triumph-Feiern beim Abschließen der 11 großen Haupt-Aufgaben (u. a. 12/12 Relikte, 100/100 Äonen-Archiv, 200/200 Module, 64/64 Kalender, Turm-Etage 100, 60/60 Karten).",
            "Neuer Tab 📊 STATISTIK im 🎮 SPIELSTAND mit Gesamt-Fortschritt, 4 KPI-Karten, 4 Bereichen (2-spaltig am Desktop, mobil ohne Quetschen) und klarer „gefangen / noch offen“-Anzeige.",
            "Volle Desktop-Breite im Game-Hub, anklickbare Relikt-Vitrine mit Funddatum & XP-Bonus-Anzeige, Umschalter für Gaming- & Klassik-Modus, Desktop-Tooltips sowie kompaktes Smartphone-Klappmenü (☰ MENÜ)."
          ],
          en: [
            "The 100-Aeon Archive (Phase II unlocked at 12/12 Core Relics): ~1–1.5 year long-term hunt (every 20–30 min) for 100 cosmic fragments across 10 epochs (🟢 Aeon Shards 81%, 🔵 Phase Crystals 18% & 🟡 Legendary Singularity Cores 1% for the 10 Master Artifacts).",
            "Grand Triumph celebration banners whenever one of the 11 major goals is completed (12/12 Relics, 100/100 Aeon Archive, 200/200 Modules, 64/64 Calendars, Tower Floor 100, 60/60 Cards, etc.).",
            "New 📊 STATISTICS tab inside 🎮 GAME HUB with overall progress %, 4 KPI cards, 4 sections (2-column desktop layout, crisp mobile layout) showing both caught and remaining counts.",
            "Full desktop width for the Game Hub, clickable Relic Showcase with catch dates & XP bonus badges, Gaming vs. Classic Mode toggle, desktop-only tooltips, and collapsible mobile menu (☰ MENU)."
          ]
        }
      },
      {
        version: "1.06",
        date: "2026-12-29",
        items: {
          de: [
            "Großes Chronos RPG & zentrales 🎮 SPIELSTAND-Cockpit (Taste G) – 100 % Einzelspieler bei völlig unmanipulierbarem Sekundenzähler!",
            "Alle 12 vernetzten Langzeit-Systeme: Spieler-Level 1–100, 200-Module-Entdecker-Pass, 64-Kalender-Weltreise, Chrono-Gefährte (5 Stufen), Kostenloser Jahreszeiten-Pass (20 Stufen), 100-Etagen-Chronos-Turm, 4 Zeit-Bosskämpfe, Tägliche 3-Disziplinen-Prüfung, 9-Talente-Fähigkeitenbaum, 60-Karten-Sammelalbum mit Booster-Packs, 12-Kapitel-Schnitzeljagd „Das Chronos-Mysterium“, Live-Zeit-Kometen & Ruhmeshalle/Schatzkammer (inkl. Quanten-Splitter & Relikte).",
            "Ausführliche, laienverständliche Erklärungen (DE/EN) für alle 200 Module in ruhiger Einzelansicht + direkter „? ERKLÄRUNG“-Button über jedem Modul."
          ],
          en: [
            "Major Chronos RPG & central 🎮 GAME HUB (key G) – 100% single-player with a completely untouchable total second counter!",
            "All 12 interconnected long-term systems: Player Level 1–100, 200-Module Explorer Pass, 64-Calendar World Tour, Chrono Companion (5 stages), Free Seasonal Pass (20 tiers), 100-Floor Chronos Tower, 4 Time Boss Battles, Daily 3-Discipline Trial, 9-Talent Skill Tree, 60-Card Collection Album with free Boosters, 12-Chapter 'Chronos Mystery' Hunt, Live Time Comets & Hall of Fame / Treasure Vault (incl. Quantum Shards & Relics).",
            "Beginner-friendly explanations (DE/EN) for all 200 modules in a clean single-module dropdown reader + direct '? EXPLAIN' button above every active module."
          ]
        }
      },
      {
        version: "1.05",
        date: "2026-12-29",
        items: {
          de: [
            "200 einzigartige Module komplett erreicht – darunter 64 faszinierende Kalender (Antike, Weltkulturen, Reformen, Astronomie & Popkultur), alle mit eigener Live-Uhr!",
            "Neues Modul #200: Master 20-Kalender-Live-Vergleich für heute oder jedes Wunschdatum.",
            "Drag & Drop im Modul-Manager inkl. schwebendem Neon-Drag-Dock beim Scrollen durch den Katalog.",
            "Modul-Vollbild (Seitengröße) für alle 200 Module (Button ⛶ / Taste E, Schließen mit ✕ oder ESC) – mit dezent mit-tickender Sekundenzahl oben links.",
            "Neues Handbuch (📖 ANLEITUNG) mit Schnellstart & alphabetischer A–Z-Erklärung aller 200 Module sowie dieser Versionsverlauf (v1.05)."
          ],
          en: [
            "Reached 200 unique modules – including 64 fascinating calendars (ancient, world cultures, reforms, astronomy & pop culture), each with its own live clock!",
            "New Module #200: Master 20-Calendar Live Comparator for today or any custom date.",
            "Drag & Drop in the Module Manager including a floating Neon Drag-Dock when scrolling down the catalog.",
            "Module Fullscreen (page-size stage mode) for all 200 modules (button ⛶ / key E, close with ✕ or ESC) with subtle live total seconds top-left.",
            "New Guide (📖 GUIDE) with Quick Start & alphabetical A–Z directory of all 200 modules plus this changelog (v1.05)."
          ]
        }
      },
      {
        version: "1.04",
        date: "2026-12-28",
        items: {
          de: [
            "Große 10-Welten-Erweiterung: Exotische Uhren, Mathematik, Kosmos, Generative Kunst, Web-Audio-Synthese (0 Audiodateien), Minispiele, Alltags-Tools, Kultur, Abenteuer & Power-Tools.",
            "Modul-Manager 2.0 mit Live-Suche, dynamischen Kategorie-Filtern, Favoriten-Sets & Lazy-Mount (0 % Leerlauf-Last)."
          ],
          en: [
            "Major 10-Worlds expansion: exotic clocks, math, cosmos, generative art, Web Audio synthesis (0 audio files), mini-games, daily tools, culture, quests & power tools.",
            "Module Manager 2.0 with live search, dynamic category chips, favorite tab profiles & lazy-mount (0% idle load)."
          ]
        }
      },
      {
        version: "1.03",
        date: "2026-12-28",
        items: {
          de: [
            "Kosmische Spezial-Module: Orbit-Raumstation (18 Strukturen × 5 Ausbaustufen), Lebender Zeit-Organismus, Geheim-Terminal, Generativer Fingerabdruck & Chronos Wrapped.",
            "Verbesserte Kopfzeile, Zahl in Worten direkt unter dem Hauptzähler & umgekehrte Sprachumschaltung (EN/DE)."
          ],
          en: [
            "Cosmic special modules: Orbit Station (18 structures × 5 upgrade tiers), Living Time Organism, Secret Terminal, Generative Fingerprint & Chronos Wrapped.",
            "Refined header layout, number-in-words directly below the main counter & intuitive EN/DE language toggle."
          ]
        }
      },
      {
        version: "1.02",
        date: "2026-12-27",
        items: {
          de: [
            "5+1 anpassbare Tab-Leiste mit persönlichem Favoriten (Tab 1), Silvester-Countdown, DSGVO-konformem Besucherzähler & Impressum/Datenschutz.",
            "Textgrößen-Steuerung (A− / A / A+), Responsive Smartphone-/Tablet-Ansicht & Zweisprachigkeit (DE/EN)."
          ],
          en: [
            "5+1 customizable tab bar with personal favorite (Tab 1), New Year's Eve countdown, GDPR-compliant visitor counter & legal notice.",
            "Font-size controls (A− / A / A+), responsive mobile/tablet layout & full bilingual DE/EN support."
          ]
        }
      },
      {
        version: "1.00",
        date: "2026-12-26",
        items: {
          de: [
            "Erstveröffentlichung von NEON CHRONOS – Der ewige Echtzeit-Sekundenzähler im Neon-Design mit Hintergrund-Weiterzählung, Meilensteinen, Muster-Radar & lokaler Speicherung."
          ],
          en: [
            "Initial release of NEON CHRONOS – the eternal real-time neon second counter with background persistence, milestones, pattern radar & local storage."
          ]
        }
      }
    ],
    STORAGE_KEY: "tickCounter",
    TIME_KEY: "tickCounterTimestamp",
    META_KEY: "neonChronosMeta",
    SAVE_INTERVAL: 10000,
    ABSENCE_THRESHOLD_SEC: 60,
    CATCH_WINDOW_MS: 12000,
    MAX_PINNED_TABS: 5,
    FONT_SCALE_KEY: "neonChronosFontScale",
    FONT_SCALES: [0.85, 0.92, 1, 1.12, 1.25, 1.4],

    // Standard-Belegung der 5 frei wählbaren Tabs (Slot 1 = persönlicher Favorit)
    DEFAULT_PINNED_TABS: ["yearcount", "numlab", "timebars", "milestones", "chronicle"],

    // Vollständiger 30-Modul-Katalog (im 6. Tab "Module" verwaltbar)
    MODULES: [
      // Kern-Module (5)
      { id: "milestones", icon: "★", cat: "core",  nameKey: "mod_milestones_name", descKey: "mod_milestones_desc" },
      { id: "goals",      icon: "⚑", cat: "core",  nameKey: "mod_goals_name",      descKey: "mod_goals_desc" },
      { id: "archive",    icon: "◎", cat: "core",  nameKey: "mod_archive_name",    descKey: "mod_archive_desc" },
      { id: "capsule",    icon: "❖", cat: "core",  nameKey: "mod_capsule_name",    descKey: "mod_capsule_desc" },
      { id: "chronicle",  icon: "▦", cat: "core",  nameKey: "mod_chronicle_name",  descKey: "mod_chronicle_desc" },
      // Zeit, Kalender & Labor (9)
      { id: "yearcount",  icon: "🎆", cat: "time", nameKey: "mod_yearcount_name",  descKey: "mod_yearcount_desc" },
      { id: "numlab",     icon: "⌗", cat: "time",  nameKey: "mod_numlab_name",     descKey: "mod_numlab_desc" },
      { id: "timebars",   icon: "▬", cat: "time",  nameKey: "mod_timebars_name",   descKey: "mod_timebars_desc" },
      { id: "visualizer", icon: "∿", cat: "time",  nameKey: "mod_visualizer_name", descKey: "mod_visualizer_desc" },
      { id: "worldclock", icon: "🌐", cat: "time", nameKey: "mod_worldclock_name", descKey: "mod_worldclock_desc" },
      { id: "lifesec",    icon: "🎂", cat: "time", nameKey: "mod_lifesec_name",    descKey: "mod_lifesec_desc" },
      { id: "moon",       icon: "☾", cat: "time",  nameKey: "mod_moon_name",       descKey: "mod_moon_desc" },
      { id: "datecalc",   icon: "📅", cat: "time", nameKey: "mod_datecalc_name",   descKey: "mod_datecalc_desc" },
      { id: "timeline",   icon: "⟿", cat: "time",  nameKey: "mod_timeline_name",   descKey: "mod_timeline_desc" },
      // Werkzeuge & Fokus (7)
      { id: "trackers",   icon: "⏱", cat: "tools", nameKey: "mod_trackers_name",   descKey: "mod_trackers_desc" },
      { id: "countdowns", icon: "⏳", cat: "tools", nameKey: "mod_countdowns_name", descKey: "mod_countdowns_desc" },
      { id: "pomodoro",   icon: "◔", cat: "tools", nameKey: "mod_pomodoro_name",   descKey: "mod_pomodoro_desc" },
      { id: "interval",   icon: "⟳", cat: "tools", nameKey: "mod_interval_name",   descKey: "mod_interval_desc" },
      { id: "stopwatch",  icon: "◷", cat: "tools", nameKey: "mod_stopwatch_name",  descKey: "mod_stopwatch_desc" },
      { id: "workday",    icon: "☀", cat: "tools", nameKey: "mod_workday_name",    descKey: "mod_workday_desc" },
      { id: "breathe",    icon: "◯", cat: "tools", nameKey: "mod_breathe_name",    descKey: "mod_breathe_desc" },
      // Spiele, Shop & Log (9)
      { id: "timegame",   icon: "⚡", cat: "play", nameKey: "mod_timegame_name",   descKey: "mod_timegame_desc" },
      { id: "sniper",     icon: "◎", cat: "play",  nameKey: "mod_sniper_name",     descKey: "mod_sniper_desc" },
      { id: "reflex",     icon: "⚡", cat: "play", nameKey: "mod_reflex_name",     descKey: "mod_reflex_desc" },
      { id: "rhythm",     icon: "♫", cat: "play",  nameKey: "mod_rhythm_name",     descKey: "mod_rhythm_desc" },
      { id: "quiz",       icon: "?", cat: "play",  nameKey: "mod_quiz_name",       descKey: "mod_quiz_desc" },
      { id: "puzzle",     icon: "❖", cat: "play",  nameKey: "mod_puzzle_name",     descKey: "mod_puzzle_desc" },
      { id: "challenges", icon: "✦", cat: "play",  nameKey: "mod_challenges_name", descKey: "mod_challenges_desc" },
      { id: "shop",       icon: "★", cat: "play",  nameKey: "mod_shop_name",       descKey: "mod_shop_desc" },
      { id: "journal",    icon: "✎", cat: "play",  nameKey: "mod_journal_name",    descKey: "mod_journal_desc" },
      // Außergewöhnliche Kosmos-, Klang- & Kreativ-Module (6)
      { id: "organism",    icon: "🧬", cat: "play", nameKey: "mod_organism_name",    descKey: "mod_organism_desc" },
      { id: "planets",     icon: "🪐", cat: "time", nameKey: "mod_planets_name",     descKey: "mod_planets_desc" },
      { id: "melody",      icon: "🎵", cat: "play", nameKey: "mod_melody_name",      descKey: "mod_melody_desc" },
      { id: "history",     icon: "📜", cat: "time", nameKey: "mod_history_name",     descKey: "mod_history_desc" },
      { id: "fingerprint", icon: "🎨", cat: "play", nameKey: "mod_fingerprint_name", descKey: "mod_fingerprint_desc" },
      { id: "orbit",       icon: "🛰", cat: "play", nameKey: "mod_orbit_name",       descKey: "mod_orbit_desc" }
    ],

    // Orbit-Kraftwerk Ausbaustufen (#9 – 18 Langzeit-Module über 1 Min. bis 10 Jahre, je Lv. 1–5)
    ORBIT_UPGRADES: [
      { id: "sat_1",         cost: 60,        icon: "🛰" },
      { id: "solar_ring",    cost: 300,       icon: "◎" },
      { id: "sat_2",         cost: 900,       icon: "📡" },
      { id: "moon_base",     cost: 3600,      icon: "☾" },
      { id: "beacon",        cost: 10000,     icon: "✦" },
      { id: "comet",         cost: 36000,     icon: "☄" },
      { id: "stargate",      cost: 100000,    icon: "⬡" },
      { id: "dyson",         cost: 500000,    icon: "☀" },
      { id: "asteroid_belt", cost: 1000000,   icon: "◌" },
      { id: "twin_moon",     cost: 2500000,   icon: "◐" },
      { id: "plasma_shield", cost: 5000000,   icon: "◈" },
      { id: "nebula_veil",   cost: 10000000,  icon: "☁" },
      { id: "fleet",         cost: 15000000,  icon: "➤" },
      { id: "wormhole",      cost: 31536000,  icon: "🌀" },
      { id: "ringworld",     cost: 63072000,  icon: "◯" },
      { id: "binary_star",   cost: 100000000, icon: "✶" },
      { id: "pulsar_towers", cost: 157680000, icon: "❖" },
      { id: "aeon_citadel",  cost: 315360000, icon: "∞" }
    ],

    // Sternen-Shop-Items (v1.18: 34 rein optische Personalisierungs-Extras in 10 Kategorien!)
    SHOP_ITEMS: [
      // 1. Exklusive Farb-Themes (8)
      { id: "theme_amber",      type: "theme",    cat: "theme",    value: "amber",      cost: 50,  icon: "🟧" },
      { id: "theme_ice",        type: "theme",    cat: "theme",    value: "ice",        cost: 50,  icon: "❄" },
      { id: "theme_synthwave",  type: "theme",    cat: "theme",    value: "synthwave",  cost: 65,  icon: "🌆" },
      { id: "theme_matrix",     type: "theme",    cat: "theme",    value: "matrix",     cost: 65,  icon: "🟩" },
      { id: "theme_volcano",    type: "theme",    cat: "theme",    value: "volcano",    cost: 75,  icon: "🌋" },
      { id: "theme_sakura",     type: "theme",    cat: "theme",    value: "sakura",     cost: 75,  icon: "🌸" },
      { id: "theme_deepsea",    type: "theme",    cat: "theme",    value: "deepsea",    cost: 85,  icon: "🌊" },
      { id: "theme_retrobw",    type: "theme",    cat: "theme",    value: "retrobw",    cost: 80,  icon: "🎞️" },
      { id: "theme_steampunk",  type: "theme",    cat: "theme",    value: "steampunk",  cost: 95,  icon: "⚙️" },
      { id: "theme_obsidian",   type: "theme",    cat: "theme",    value: "obsidian",   cost: 110, icon: "🖤" },
      // 2. Ziffern-Stile (6)
      { id: "digit_led",        type: "digit",    cat: "digit",    value: "led",        cost: 50,  icon: "8" },
      { id: "digit_crt",        type: "digit",    cat: "digit",    value: "crt",        cost: 65,  icon: "▤" },
      { id: "digit_flip",       type: "digit",    cat: "digit",    value: "flip",       cost: 80,  icon: "⊟" },
      { id: "digit_nixie",      type: "digit",    cat: "digit",    value: "nixie",      cost: 85,  icon: "💡" },
      { id: "digit_outline",    type: "digit",    cat: "digit",    value: "outline",    cost: 90,  icon: "⬡" },
      { id: "digit_luxury",     type: "digit",    cat: "digit",    value: "luxury",     cost: 95,  icon: "🕰" },
      // 3. Ziffern-Farbverläufe (3)
      { id: "grad_sunset",      type: "gradient", cat: "gradient", value: "sunset",     cost: 95,  icon: "🌅" },
      { id: "grad_prism",       type: "gradient", cat: "gradient", value: "prism",      cost: 115, icon: "🌈" },
      { id: "grad_aurora",      type: "gradient", cat: "gradient", value: "aurora",     cost: 130, icon: "🌌" },
      // 4. Animierte Zähler-Rahmen (4)
      { id: "frame_hud",        type: "frame",    cat: "frame",    value: "hud",        cost: 90,  icon: "🎯" },
      { id: "frame_pulse",      type: "frame",    cat: "frame",    value: "pulse",      cost: 110, icon: "⚡" },
      { id: "frame_gold",       type: "frame",    cat: "frame",    value: "gold",       cost: 145, icon: "🏆" },
      { id: "frame_prism",      type: "frame",    cat: "frame",    value: "prism",      cost: 175, icon: "💎" },
      // 5. Live-Hintergründe (5)
      { id: "bg_waves",         type: "bg",       cat: "bg",       value: "waves",      cost: 65,  icon: "∿" },
      { id: "bg_matrix",        type: "bg",       cat: "bg",       value: "matrix",     cost: 80,  icon: "⋮" },
      { id: "bg_aurora",        type: "bg",       cat: "bg",       value: "aurora",     cost: 95,  icon: "✨" },
      { id: "bg_fireflies",     type: "bg",       cat: "bg",       value: "fireflies",  cost: 110, icon: "🪲" },
      { id: "bg_grid",          type: "bg",       cat: "bg",       value: "grid",       cost: 135, icon: "🌐" },
      // 6. Sekunden-Tick-Effekte (2)
      { id: "tick_heartbeat",   type: "tick",     cat: "fx",       value: "heartbeat",  cost: 85,  icon: "💓" },
      { id: "tick_shimmer",     type: "tick",     cat: "fx",       value: "shimmer",    cost: 115, icon: "✨" },
      // 7. Partikel-Formen bei Fängen & Meilensteinen (3)
      { id: "part_stars",       type: "particle", cat: "fx",       value: "stars",      cost: 75,  icon: "★" },
      { id: "part_rings",       type: "particle", cat: "fx",       value: "rings",      cost: 95,  icon: "◎" },
      { id: "part_snow",        type: "particle", cat: "fx",       value: "snow",       cost: 105, icon: "❄" },
      // 8. Kachel-Design für „Die vergangene Zeit“ (3)
      { id: "tiles_glass",      type: "tiles",    cat: "style",    value: "glass",      cost: 80,  icon: "🧊" },
      { id: "tiles_capsule",    type: "tiles",    cat: "style",    value: "capsule",    cost: 95,  icon: "💊" },
      { id: "tiles_holo",       type: "tiles",    cat: "style",    value: "holo",       cost: 120, icon: "🪩" },
      // 9. Titel- & Motto-Veredelung (2)
      { id: "title_gold",       type: "title",    cat: "style",    value: "gold",       cost: 90,  icon: "✨" },
      { id: "title_neon",       type: "title",    cat: "style",    value: "neon",       cost: 125, icon: "🌈" },
      // 10. Prestige & Meister-Siegel (3)
      { id: "aura_glow",        type: "aura",     cat: "prestige", value: "aura",       cost: 100, icon: "✦" },
      { id: "prestige_crown",   type: "crown",    cat: "prestige", value: "crown",      cost: 250, icon: "👑" },
      { id: "prestige_eternal", type: "eternal",  cat: "prestige", value: "eternal",    cost: 450, icon: "♾️" }
    ],

    // 12 Seltene Zeit-Anomalien / Relikte (#3)
    ANOMALY_RELICS: [
      { id: "quantum_shard",  icon: "◈" },
      { id: "tachyon_spark",  icon: "⚡" },
      { id: "chrono_crystal", icon: "❖" },
      { id: "epoch_dust",     icon: "✦" },
      { id: "aether_ring",    icon: "◎" },
      { id: "pulsar_core",    icon: "✶" },
      { id: "nebula_drop",    icon: "☾" },
      { id: "prism_tick",     icon: "△" },
      { id: "infinity_knot",  icon: "∞" },
      { id: "solar_grain",    icon: "☀" },
      { id: "void_echo",      icon: "◉" },
      { id: "golden_second",  icon: "★" }
    ],

    WORLD_CITIES: [
      { tz: "Europe/Berlin",       name: "Berlin" },
      { tz: "Europe/London",       name: "London" },
      { tz: "UTC",                 name: "UTC" },
      { tz: "America/New_York",    name: "New York" },
      { tz: "America/Los_Angeles", name: "Los Angeles" },
      { tz: "America/Sao_Paulo",   name: "São Paulo" },
      { tz: "Asia/Dubai",          name: "Dubai" },
      { tz: "Asia/Kolkata",        name: "Mumbai" },
      { tz: "Asia/Singapore",      name: "Singapur" },
      { tz: "Asia/Tokyo",          name: "Tokio" },
      { tz: "Australia/Sydney",    name: "Sydney" },
      { tz: "Pacific/Auckland",    name: "Auckland" },
      { tz: "Africa/Cairo",        name: "Kairo" },
      { tz: "Atlantic/Reykjavik",  name: "Reykjavik" }
    ],

    DEFAULT_WORLD_CITIES: [
      "Europe/Berlin",
      "Europe/London",
      "America/New_York",
      "Asia/Tokyo",
      "Australia/Sydney",
      "UTC"
    ],

    JOURNAL_MOODS: [
      { id: "inspired", icon: "✦" },
      { id: "good",     icon: "☀" },
      { id: "focused",  icon: "◎" },
      { id: "calm",     icon: "☾" },
      { id: "energy",   icon: "⚡" },
      { id: "thought",  icon: "◈" }
    ],

    THEMES: [
      { id: "green",     name: "Neon Grün",    color: "#63ffae", bg: "#050b0a", unlockSec: 0n,       unlockLabel: "Start" },
      { id: "cyan",      name: "Cyber Cyan",   color: "#45f0ff", bg: "#04090e", unlockSec: 86400n,   unlockLabel: "1 Tag" },
      { id: "gold",      name: "Solar Gold",   color: "#ffd166", bg: "#0c0905", unlockSec: 604800n,  unlockLabel: "1 Woche" },
      { id: "red",       name: "Plasma Rot",   color: "#ff6b81", bg: "#0c0507", unlockSec: 2592000n, unlockLabel: "1 Monat" },
      { id: "violet",    name: "Ultraviolett", color: "#c084fc", bg: "#08050e", unlockSec: 8640000n, unlockLabel: "100 Tage" },
      { id: "synthwave", name: "Synthwave",    color: "#ff4fd8", bg: "#0d0414", unlockSec: 0n, shopItem: "theme_synthwave" },
      { id: "matrix",    name: "Matrix Code",  color: "#00ff41", bg: "#010602", unlockSec: 0n, shopItem: "theme_matrix" },
      { id: "amber",     name: "Amber CRT",    color: "#ff9f1c", bg: "#0b0601", unlockSec: 0n, shopItem: "theme_amber" },
      { id: "ice",       name: "Polar Eis",    color: "#e0f4ff", bg: "#050a10", unlockSec: 0n, shopItem: "theme_ice" },
      { id: "volcano",   name: "Vulkan-Glut",  color: "#ff5a1f", bg: "#100503", unlockSec: 0n, shopItem: "theme_volcano" },
      { id: "sakura",    name: "Sakura-Neon",  color: "#ff7ac6", bg: "#110612", unlockSec: 0n, shopItem: "theme_sakura" },
      { id: "deepsea",   name: "Tiefsee",      color: "#00f5d4", bg: "#020b12", unlockSec: 0n, shopItem: "theme_deepsea" },
      { id: "retrobw",   name: "Retro S/W",    color: "#f2f2f2", bg: "#070707", unlockSec: 0n, shopItem: "theme_retrobw" },
      { id: "steampunk", name: "Steampunk",    color: "#e6b35c", bg: "#0d0805", unlockSec: 0n, shopItem: "theme_steampunk" },
      { id: "obsidian",  name: "Gold-Obsidian",color: "#f5c84c", bg: "#080706", unlockSec: 0n, shopItem: "theme_obsidian" },
      { id: "custom",    name: "Mein Theme",   color: "#63ffae", bg: "#050b0a", unlockSec: 0n, isCustom: true }
    ],

    SOUND_PROFILES: [
      { id: "off",      label: "AUS",        short: "AUS" },
      { id: "scifi",    label: "SCI-FI",     short: "SCI-FI" },
      { id: "mech",     label: "UHRWERK",    short: "UHRWERK" },
      { id: "sonar",    label: "SONAR",      short: "SONAR" },
      { id: "terminal", label: "TERMINAL",   short: "TERMINAL" },
      { id: "heart",    label: "HERZSCHLAG", short: "PULS" }
    ],

    MILESTONES: [
      { target: 100n,        label: "Erste Hundert" },
      { target: 1000n,       label: "1.000 Sekunden" },
      { target: 3600n,       label: "1 Stunde" },
      { target: 10000n,      label: "10.000 Sekunden" },
      { target: 86400n,      label: "1 ganzer Tag" },
      { target: 100000n,     label: "Hunderttausend" },
      { target: 250000n,     label: "Viertelmillion" },
      { target: 500000n,     label: "Halbe Million" },
      { target: 604800n,     label: "1 Woche" },
      { target: 1000000n,    label: "1 Million Sek." },
      { target: 2592000n,    label: "30 Tage" },
      { target: 5000000n,    label: "5 Millionen Sek." },
      { target: 10000000n,   label: "10 Millionen Sek." },
      { target: 31536000n,   label: "1 volles Jahr" },
      { target: 100000000n,  label: "100 Millionen" },
      { target: 1000000000n, label: "1 Milliarde Sek." }
    ],

    RANKS: [
      { id: "spark",     minSec: 0n,         name: "Sekunden-Funke",    symbol: "✦", tier: 1, reqLabel: "Start" },
      { id: "minute",    minSec: 60n,        name: "Minuten-Wächter",   symbol: "◈", tier: 1, reqLabel: "1 Min." },
      { id: "hour",      minSec: 3600n,      name: "Stunden-Architekt", symbol: "❖", tier: 1, reqLabel: "1 Std." },
      { id: "day",       minSec: 86400n,     name: "Tages-Chronist",    symbol: "⬡", tier: 2, reqLabel: "1 Tag" },
      { id: "week",      minSec: 604800n,    name: "Wochen-Navigator",  symbol: "✧", tier: 2, reqLabel: "1 Woche" },
      { id: "month",     minSec: 2592000n,   name: "Mond-Hüter",        symbol: "☾", tier: 3, reqLabel: "30 Tage" },
      { id: "century",   minSec: 8640000n,   name: "Zenturien-Wächter", symbol: "⏣", tier: 3, reqLabel: "100 Tage" },
      { id: "year",      minSec: 31536000n,  name: "Jahres-Souverän",   symbol: "♛", tier: 4, reqLabel: "1 Jahr" },
      { id: "star",      minSec: 100000000n, name: "Sternen-Chronist",  symbol: "✶", tier: 4, reqLabel: "100 Mio. s" },
      { id: "aeon",      minSec: 315360000n, name: "Äonen-Meister",     symbol: "∞", tier: 4, reqLabel: "10 Jahre" }
    ],

    ACHIEVEMENTS: [
      { id: "first_minute",    icon: "✦" },
      { id: "night_owl",       icon: "☾" },
      { id: "early_bird",      icon: "☀" },
      { id: "time_traveler",   icon: "⏳" },
      { id: "deep_sleeper",    icon: "❄" },
      { id: "pattern_catcher", icon: "◎" },
      { id: "pattern_master",  icon: "★" },
      { id: "archivist",       icon: "❖" },
      { id: "goal_setter",     icon: "⚑" },
      { id: "backup_pro",      icon: "⇄" },
      { id: "focus_zen",       icon: "◉" },
      { id: "streak_week",     icon: "🔥" },
      { id: "card_creator",    icon: "▣" },
      { id: "anomaly_hunter",  icon: "◈" },
      { id: "shop_buyer",      icon: "★" },
      { id: "sealed_opener",   icon: "🔓" },
      { id: "terminal_hacker", icon: ">_" },
      { id: "art_collector",   icon: "🎨" },
      { id: "orbit_architect", icon: "🛰" }
    ]
  };
})(window.NeonChronos = window.NeonChronos || {});
