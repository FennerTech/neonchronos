/* ==========================================================================
   NEON CHRONOS – Laienverständliche Modul-Erklärungen Teil 2 (#51–#100, DE/EN)
   ========================================================================== */
(function (NC) {
  "use strict";
  NC.guideData = NC.guideData || {};

  Object.assign(NC.guideData, {
    word_clock: {
      de: "Die berühmte Neon-Wortuhr zeigt dir die Uhrzeit nicht mit Zeigern oder Ziffern, sondern als leuchtende Wörter in einem Buchstaben-Raster – genau wie „ES IST FÜNF VOR HALB DREI“! In der deutschen wie auch in der englischen Ansicht leuchten immer exakt die passenden Wörter im Gitter auf, während darunter die Sekunden live weiterlaufen. Ein zeitloser Design-Klassiker fürs Wohnzimmer oder den Monitor.",
      en: "The iconic Neon Word Clock tells time without hands or numbers – by lighting up words inside a letter grid like 'IT IS TWENTY PAST FOUR'! It adapts automatically to both German and English while showing live ticking seconds underneath. A timeless design classic for any screen."
    },
    sundial: {
      de: "Wie spät ist es eigentlich nach der echten Sonne – und wo genau steht sie gerade am Himmel? Die Sonnenuhr berechnet aus deiner Uhrzeit den aktuellen Sonnenstand (Himmelsrichtung und Höhe über dem Horizont) und zeichnet live den wandernden Schatten eines historischen Sonnenuhr-Zeigers (Gnomon). So erlebst du die älteste Zeitmessmethode der Menschheit direkt auf dem Bildschirm.",
      en: "What time is it by the real sun – and where is it in the sky right now? The Sundial estimates the sun's current direction and altitude and draws the moving shadow of a classic sundial pointer (gnomon) in real time. Experience humanity's oldest timekeeper right on your screen."
    },
    roman_clock: {
      de: "Eine klassische runde Analog-Uhr mit römischen Ziffern (I bis XII) und flüssig laufenden Neon-Zeigern für Stunde, Minute und Sekunde. Besonders interessant ist ein historisches Detail: Auf vielen alten Turm- und Taschenuhren steht für die 4 nicht „IV“, sondern „IIII“ (die sogenannte Uhrmacher-Vier). Genau diesen stilvollen Klassiker kannst du hier live beobachten.",
      en: "A classic round analog clock featuring Roman numerals (I through XII) and smooth glowing neon hands for hours, minutes, and seconds. Look closely at the 4 o'clock mark: traditional clockmakers often write 'IIII' instead of 'IV' for visual balance. Enjoy this timeless watchface ticking live."
    },
    unix_epoch: {
      de: "Fast alle Computer, Smartphones und Server weltweit zählen Zeit intern mit einer einzigen riesigen Zahl: den Sekunden seit dem 1. Januar 1970, 00:00 Uhr UTC (der sogenannten „Unix-Epoche“). Hier siehst du diese magische Computer-Sekundenzahl live ticken – inklusive Countdown bis zum berühmten „Jahr-2038-Problem“, wenn ältere 32-Bit-Computer an ihre Zahlengrenze stoßen!",
      en: "Almost every computer, phone, and server on Earth tracks time using one giant number: seconds elapsed since January 1, 1970, 00:00 UTC (the 'Unix Epoch'). Watch this core computing timestamp tick live – complete with a countdown to the famous Year-2038 rollover when old 32-bit systems overflow!"
    },
    cosmic_cal: {
      de: "Der Astronom Carl Sagan hatte eine geniale Idee: Wenn man die gesamten 13,8 Milliarden Jahre unseres Universums in ein einziges Erdjahr presst (Urknall am 1. Januar, 00:00 Uhr), wann geschah dann was? Die Erde entsteht erst im September, die Dinosaurier erscheinen an Weihnachten – und die gesamte Menschheitsgeschichte passt in die allerletzten Sekunden vor Mitternacht am 31. Dezember! Hier kannst du diese gewaltigen Maßstäbe live erkunden.",
      en: "Astronomer Carl Sagan had a brilliant idea: compress all 13.8 billion years of the universe into a single calendar year (Big Bang on January 1st at midnight). Earth doesn't form until September, dinosaurs appear on Christmas Day – and all of recorded human history fits into the very last seconds of December 31st! Explore this mind-blowing scale live here."
    },
    maya_julian: {
      de: "Zwei legendäre historische Tageszählungen auf einen Blick: Links siehst du das heutige Datum in der Langen Zählung der Maya (wie „13.0.14.2.5“ – berühmt geworden durch den Zykluswechsel 2012) samt dem heiligen 260-Tage-Tzolk'in-Zeichen. Rechts tickt das Julianische Datum (JD), mit dem Astronomen seit Jahrhunderten jeden Tag ohne Monatslängen-Chaos fortlaufend zählen.",
      en: "Two legendary continuous day counts side by side: on the left is today's Maya Long Count (like '13.0.14.2.5', famous from the 2012 cycle turn) plus the sacred 260-day Tzolk'in sign. On the right ticks the astronomical Julian Date (JD), used by astronomers for centuries to count days continuously without irregular months."
    },
    prime_factors: {
      de: "Jede ganze Zahl lässt sich eindeutig wie aus Lego-Steinen aus Primzahlen (2, 3, 5, 7, 11 …) zusammenbauen – man nennt das Primfaktorzerlegung. Dieses Modul zerlegt deinen aktuellen Sekundenzähler jede Sekunde blitzschnell in genau diese Grundbausteine! Sobald dein Zähler selbst eine reine, unzerlegbare Primzahl ist, leuchtet das Modul besonders festlich auf.",
      en: "Every whole number can be built like Lego bricks out of prime numbers (2, 3, 5, 7, 11 …) – known as prime factorization. This module breaks your live second counter into its exact prime building blocks every single second! Whenever your counter lands on a pure indivisible prime, it highlights the moment."
    },
    collatz_journey: {
      de: "Das Collatz-Problem (auch 3n+1-Rätsel) ist eines der berühmtesten ungelösten Rätsel der Mathematik – und trotzdem kinderleicht: Nimm deine aktuelle Sekundenzahl; ist sie gerade, teile sie durch 2; ist sie ungerade, rechne mal 3 plus 1. Wiederholt man das immer weiter, scheint jede Zahl irgendwann bei 1 zu landen! Dieses Modul berechnet und zeichnet jede Sekunde live die komplette „Achterbahn-Reise“ deiner aktuellen Zahl bis zur 1.",
      en: "The Collatz Conjecture (3n+1) is one of math's most famous unsolved puzzles, yet its rule is super simple: take your current second count; if even, divide by 2; if odd, multiply by 3 and add 1. Repeat and every tested number eventually falls to 1! Watch the live roller-coaster path and peak height of your current number every second."
    },
    pi_finder: {
      de: "Die Kreiszahl Pi (3,14159265…) hat unendlich viele Nachkommastellen ohne festes Muster – viele glauben, dass fast jede beliebige Zahlenfolge irgendwo darin versteckt ist! Dieses Modul sucht live in tausenden Nachkommastellen von Pi nach deinem aktuellen Sekundenzähler (oder nach einer eigenen Wunschzahl wie deinem Geburtstag) und zeigt dir die exakte Fundstelle farbig markiert an.",
      en: "The number Pi (3.14159265…) stretches on forever without repeating – so almost any short digit sequence hides inside it! This module searches thousands of digits of Pi for your live counter value (or any custom number like your birthday) and highlights the exact position where it appears."
    },
    fib_golden: {
      de: "Bei den berühmten Fibonacci-Zahlen (1, 1, 2, 3, 5, 8, 13, 21 …) ist jede Zahl die Summe der beiden vorherigen – ein Muster, das in Sonnenblumen, Tannenzapfen und Schneckenhäusern vorkommt. Dieses Modul zeigt dir, zwischen welchen beiden Fibonacci-Zahlen dein Zähler gerade steht, wie nah du am Goldenen Schnitt (1,618) bist und zeichnet dazu eine leuchtende Goldene Spirale.",
      en: "In the famous Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21 …), each number is the sum of the two before it – a pattern found throughout sunflowers, pinecones, and shells. See which Fibonacci numbers surround your live counter, how close it sits to the Golden Ratio (1.618), and watch a glowing Golden Spiral."
    },
    soroban_abacus: {
      de: "Der Soroban ist der traditionelle japanische Rechenschieber (Abakus), mit dem geübte Rechner schneller sind als mancher Taschenrechner! Oben sitzt pro Stelle eine „Himmelsperle“ (Wert 5) und darunter vier „Erdperlen“ (je Wert 1). In diesem Modul schieben sich die leuchtenden Perlen jede Sekunde automatisch passend zu deinem Sekundenzähler hin und her – so lernst du ganz nebenbei, einen Abakus zu lesen!",
      en: "The Soroban is the traditional Japanese abacus, still used by speed-calculation champions today! Each column has one 'heaven bead' on top (worth 5) and four 'earth beads' below (worth 1 each). Watch the glowing beads slide automatically every second to represent your live counter – a fun way to learn how to read an abacus!"
    },
    braille_counter: {
      de: "Die Brailleschrift (Blindenschrift) stellt Buchstaben und Ziffern als fühlbare 6-Punkte-Muster dar. Dieses Modul übersetzt deinen aktuellen Sekundenzähler jede Sekunde live in echte Braille-Ziffern samt dem offiziellen Zahlenzeichen vorneweg. So siehst du eindrucksvoll, wie Menschen ohne Sehkraft Zahlen mit den Fingerspitzen lesen.",
      en: "Braille represents letters and numbers using tactile 6-dot patterns. This module translates your live second counter every second into authentic Braille digits complete with the official number prefix sign. It's an insightful glimpse into how blind readers perceive numbers by touch."
    },
    bases_lab: {
      de: "Wir Menschen rechnen im Alltag im Zehnersystem (Basis 10), weil wir zehn Finger haben – aber Mathematik funktioniert genauso gut in jeder anderen Basis von 2 bis 36! Mit einem Schieberegler wählst du hier frei jede Basis (z. B. Basis 2, 8, 12, 16 oder 36) und siehst live, wie dein Sekundenzähler darin aussieht. Ein spielerischer Ausflug in die Welt der Zahlensysteme.",
      en: "Humans count in base 10 because we have ten fingers – yet math works seamlessly in any base from 2 to 36! Slide to pick any base (such as 2, 8, 12, 16, or 36) and watch your live counter instantly transform into that numeral system. A playful playground for curious minds."
    },
    digit_compass: {
      de: "Die Quersumme entsteht, wenn man alle einzelnen Ziffern einer Zahl zusammenzählt (z. B. wird aus 123 die 1+2+3 = 6), bis am Ende eine einzige Grundziffer von 1 bis 9 übrig bleibt (die iterierte Quersumme). Dieses Modul berechnet beide Werte jede Sekunde live für deinen Zähler und zeigt die resultierende Zahl als leuchtende Kompass-Nadel im 9er-Kreis.",
      en: "A digit sum adds all individual digits of a number together (for example 123 → 1+2+3 = 6), and repeating this yields a single digital root from 1 to 9. This module calculates both live for your counter every second and points a glowing compass needle around a 9-point circle."
    },
    ancient_numerals: {
      de: "Wie hätten eigentlich die alten Ägypter, Babylonier, Griechen oder Maya deinen heutigen Sekundenzähler aufgeschrieben? Dieses Modul übersetzt deine laufende Sekundenzahl jede Sekunde gleichzeitig in mehrere historische Zahlschriften der Menschheit – von ägyptischen Hieroglyphen über Keilschrift-Symbole bis zu Maya-Punkten und Balken. Geschichte und Mathematik vereint!",
      en: "How would the Ancient Egyptians, Babylonians, Greeks, or Maya have written your current second counter? Every second this module translates your live count simultaneously into multiple historical numeral scripts – from Egyptian hieroglyphs and cuneiform to Maya dots and bars. History meets math!"
    },
    benford_stats: {
      de: "Das erstaunliche Benfordsche Gesetz besagt: In echten Natur- und Wachstumszahlen beginnt fast ein Drittel aller Zahlen mit der Ziffer 1 (30,1 %), aber nur knapp 4,6 % mit der Ziffer 9! Dieses Modul wertet die Anfangsziffern deiner Zähler-Historie, Schnappschüsse und Muster aus und vergleicht sie live in einem Balkendiagramm mit der berühmten Benford-Kurve.",
      en: "Benford's Law reveals a surprising quirk of nature: in real-world growing numbers, about 30.1% start with the digit 1, while only 4.6% start with 9! This module analyzes the leading digits from your counter history and compares them live in a bar chart against the famous Benford curve."
    },
    light_radar: {
      de: "Licht rast mit unglaublichen 299.792 Kilometern pro Sekunde durchs All – das sind über 7 Erdumrundungen in einer einzigen Sekunde! Dieses Modul berechnet live, wie weit ein Lichtstrahl inzwischen geflogen wäre, der exakt beim Start deines Sekundenzählers losgeschickt wurde: Hat er schon den Mond, den Mars, den Saturn oder sogar den Rand unseres Sonnensystems passiert?",
      en: "Light speeds through space at an incredible 299,792 kilometers per second – over 7 laps around Earth in a single second! This module tracks how far a beam of light launched at the exact moment you started your counter has traveled by now: past the Moon, Mars, Saturn, or even the edge of our Solar System!"
    },
    daylight_map: {
      de: "Wo auf der Erde scheint gerade die Sonne, und wo ist es mitten in der Nacht? Dieses Modul zeichnet live eine stilisierte Weltkarte mit der aktuellen Tag-Nacht-Grenze (Terminator) und dem exakten Punkt, über dem die Sonne im Moment senkrecht steht. So siehst du in Echtzeit, wie die Dämmerung über die Kontinente wandert.",
      en: "Where on Earth is the sun shining right now, and where is it midnight? This module draws a live stylized world map showing the real-time day/night boundary (terminator) and the exact spot directly beneath the sun. Watch twilight sweep continuously across the continents."
    },
    tide_clock: {
      de: "Ebbe und Flut werden vor allem von der Anziehungskraft des Mondes gesteuert – ein voller Gezeitenzyklus dauert durchschnittlich 12 Stunden und 25 Minuten. Die Gezeiten-Uhr zeigt dir als animierte Neon-Welle und Zeiger-Anzeige, in welcher Phase (auflaufendes oder ablaufendes Wasser) sich der globale Mond-Gezeitenzyklus gerade befindet und wie lange es bis zum nächsten Wechsel dauert.",
      en: "Ocean tides are driven primarily by the Moon's gravity, with each full cycle lasting roughly 12 hours and 25 minutes. This Tide Clock displays an animated neon wave and dial showing the current lunar tidal phase (rising flood or falling ebb) and the countdown to the next turn."
    },
    leap_archive: {
      de: "Warum gibt es eigentlich den 29. Februar – und was sind „Schaltsekunden“? Weil unsere Erde rund 365,2422 Tage für eine Sonnenumrundung braucht, fügt der Kalender fast alle 4 Jahre einen Schalttag ein; und weil die Erdrotation minimal schwankt, wurden seit 1972 schon 27 einzelne Schaltsekunden eingeschoben! Hier siehst du den Live-Countdown zum nächsten 29. Februar und spannende Fakten zu beiden Phänomenen.",
      en: "Why does February 29 exist – and what are 'leap seconds'? Because Earth takes about 365.2422 days to orbit the Sun, our calendar adds a leap day nearly every 4 years; and because Earth's spin wobbles slightly, 27 extra single leap seconds have been added since 1972! Track the countdown to the next Feb 29 and explore both curiosities here."
    },
    solar_orrery: {
      de: "Ein Orrery ist ein mechanisches Modell unseres Sonnensystems. Dieses Modul zeichnet alle 8 Planeten – von Merkur bis Neptun – live auf ihren echten aktuellen Umlaufbahnen rund um die Sonne! Du siehst, wo die Planeten heute im Vergleich zur Erde stehen, und kannst die Zeit auf Wunsch vorspulen, um das planetare Ballett in Bewegung zu beobachten.",
      en: "An orrery is a model of our Solar System. This module plots all 8 planets – from Mercury out to Neptune – at their real current orbital positions around the Sun! See where each planet sits relative to Earth today and optionally fast-forward time to watch the planetary dance."
    },
    space_travel: {
      de: "Wie lange bräuchte man eigentlich bis zum Mond, zum Mars, zum Jupiter oder zum nächsten Stern Proxima Centauri? Wähle einfach dein Wunschziel im All und dein Verkehrsmittel – vom Auto auf der Autobahn über einen Düsenjet und die Voyager-Sonde bis zum Lichtgeschwindigkeits-Raumschiff! Das Modul rechnet dir sofort die exakte Reisezeit in Sekunden, Tagen oder Jahren aus.",
      en: "How long would it take to reach the Moon, Mars, Jupiter, or our nearest star Proxima Centauri? Pick a cosmic destination and a vehicle – from a highway car and passenger jet to Voyager or a light-speed starship! Instantly see the exact travel time in seconds, days, or years."
    },
    halflife_sim: {
      de: "In der Physik beschreibt die Halbwertszeit, wie lange es dauert, bis genau die Hälfte eines radioaktiven Stoffes zerfallen ist. In diesem anschaulichen Live-Simulator wählst du ein Element (oder eine kurze Demo-Halbwertszeit von wenigen Sekunden) und beobachtest an hunderten leuchtenden Teilchen, wie sie nach und nach zufällig zerfallen – während eine Kurve den klassischen exponentiellen Verlauf zeichnet.",
      en: "In physics, half-life is the time it takes for exactly half of a radioactive sample to decay. Pick a real isotope or a fast demo half-life of just a few seconds and watch hundreds of glowing particles decay randomly while a live curve plots the classic exponential drop."
    },
    entropy_glass: {
      de: "Eine digitale Neon-Sanduhr, die gleichzeitig das physikalische Prinzip der Entropie (den „Zeitpfeil“ von Ordnung zu Unordnung) veranschaulicht. Feine leuchtende Sandkörner rieseln live Korn für Korn durch den engen Hals von oben nach unten. Du kannst die Sanduhr jederzeit umdrehen oder eine eigene Laufzeit wählen – wunderbar beruhigend zum Zuschauen!",
      en: "A glowing neon hourglass that also illustrates entropy (physics' 'arrow of time' moving from order toward disorder). Fine luminous grains trickle one by one through the narrow neck from top to bottom. Flip the hourglass anytime or choose a custom duration – wonderfully soothing to watch!"
    },
    quartz_drift: {
      de: "Selbst eine gute Armband-Quarzuhr geht pro Monat einige Sekunden vor oder nach – eine Atomuhr dagegen erst in Millionen Jahren! Der Quarz-Drift-Monitor vergleicht live, wie weit dein Zähler inzwischen bei einer alten mechanischen Uhr, einer normalen Quarzuhr und einer Cäsium-Atomuhr auseinanderdriften würde, und misst nebenbei, wie stabil dein Browser die 1-Sekunden-Schritte hält.",
      en: "Even a good quartz wristwatch drifts by several seconds per month, while an atomic clock takes millions of years to lose a second! This monitor compares how far an antique mechanical watch, a standard quartz watch, and a cesium atomic clock would have drifted over your elapsed time, while also checking your browser's own 1-second timer stability."
    },
    cosmic_scale: {
      de: "Eine Sekunde klingt kurz – aber in der Natur gibt es unvorstellbar kürzere und längere Zeiteinheiten! Dieses Modul rechnet deinen Zähler live in winzige Planck-Zeiten, Nanosekunden und menschliche Herzschläge um – bis hinauf zu galaktischen Jahren (wie lange unsere Sonne für eine ganze Runde um die Milchstraße braucht). Ein faszinierender Größenvergleich von ganz winzig bis gigantisch.",
      en: "A second feels short – yet nature spans unimaginably smaller and larger scales! This module converts your live counter into tiny Planck times, nanoseconds, and human heartbeats all the way up to Galactic Years (one full orbit of our Sun around the Milky Way). A mind-expanding sense of scale."
    },
    game_of_life: {
      de: "Conways „Game of Life“ ist ein weltberühmtes mathematisches Lebensspiel aus dem Jahr 1970: Auf einem Spielfeld leben oder sterben leuchtende Zellen nach drei winzigen Nachbarschaftsregeln – und trotzdem entstehen daraus faszinierende Muster, Gleiter und ganze pulsierende Kolonien! Hier tickt jede Generation exakt im 1-Sekunden-Takt, und du kannst eigene Zellen einzeichnen oder klassische Muster starten.",
      en: "Conway's 'Game of Life' is a legendary 1970 cellular simulation: glowing cells on a grid live or die by just three tiny neighbor rules, yet produce gliders, oscillators, and thriving colonies! Here every new generation steps at exactly 1 Hz (once per second), and you can draw cells or load classic patterns."
    },
    langtons_ant: {
      de: "Langtons Ameise ist ein verblüffendes Chaos-Experiment: Eine winzige digitale Ameise krabbelt über ein Gitter. Auf einem dunklen Feld dreht sie sich rechts, färbt es hell und geht weiter; auf einem hellen Feld dreht sie sich links und färbt es dunkel. Erst entsteht scheinbares Chaos – aber nach etwa 10.000 Schritten baut sie wie aus Zauberhand eine schnurgerade „Autobahn“! Du kannst sie in Echtzeit oder im Zeitraffer beobachten.",
      en: "Langton's Ant is a surprising chaos experiment: a tiny digital ant walks on a grid, turning right on dark squares and left on lit squares while flipping each square's color. At first it looks like pure chaos – yet after roughly 10,000 steps it magically builds a straight repeating 'highway'! Watch it step live or speed it up."
    },
    sec_barcode: {
      de: "Wie sähe dein aktueller Sekundenzähler aus, wenn er auf einer Supermarkt-Packung aufgedruckt wäre? Dieses Modul erzeugt jede Sekunde live einen echten Strichcode (Barcode) sowie ein quadratisches 2D-Punktmuster direkt aus deiner aktuellen Sekundenzahl. Mit jeder neuen Sekunde wechseln die Balken und Pixel wie ein lebendiges digitales Etikett.",
      en: "What would your live second counter look like printed on a store label? Every second this module generates a crisp barcode and a square 2D pixel matrix directly from your current count. With every tick, the bars and dots shift like a living digital tag."
    },
    hex_color_clock: {
      de: "Jede Uhrzeit wie 14:35:08 lässt sich direkt als Computer-Farbcode (#143508) lesen! Die Hex-Farb-Uhr verwandelt die aktuelle Uhrzeit jede Sekunde in genau diese Live-Farbe, färbt ihre Vorschaukarte entsprechend ein und zeigt dir die exakten Farbwerte (HEX und RGB). So hat jede einzelne Sekunde des Tages ihren eigenen, unverwechselbaren Farbton.",
      en: "Any clock reading like 14:35:08 can be read directly as a computer color code (#143508)! The Hex Color Clock turns the current time into that exact color every second, tinting the live preview card and displaying its HEX and RGB values. Every second of the day gets its own unique shade."
    },
    neon_maze: {
      de: "Hier wächst jede Sekunde ein leuchtendes Neon-Labyrinth Stück für Stück vor deinen Augen! Schritt für Schritt gräbt ein Algorithmus neue Gänge und Abzweigungen in das Gitter, bis ein komplettes, lösbares Labyrinth fertig ist – und beginnt dann auf Wunsch direkt das nächste. Entspannend zum Zusehen wie ein kleiner digitaler Baumeister.",
      en: "Watch a glowing neon maze grow piece by piece right before your eyes! With every passing second, an algorithm carves new corridors and branches until a complete solvable maze emerges – and you can generate a fresh one anytime. Relaxing to watch like a tiny digital architect."
    },
    kaleidoscope: {
      de: "Genau wie ein echtes Kinder-Kaleidoskop spiegelt dieses Modul farbige Neon-Formen mehrfach symmetrisch im Kreis. Mit jeder vergehenden Sekunde drehen und verwandeln sich die Muster flüssig weiter, angetrieben von deinem Sekundenzähler. Du kannst die Anzahl der Spiegelachsen verstellen und so immer neue hypnotische Lichtmuster erschaffen.",
      en: "Just like a real optical kaleidoscope, this module mirrors glowing neon shapes symmetrically around a circle. Every passing second smoothly rotates and morphs the pattern driven by your counter. Adjust the symmetry count to create endless hypnotic light patterns."
    },
    ascii_display: {
      de: "Ein liebevoller Gruß an die Pionierzeit der Computer in den 1980er Jahren! Der ASCII-Banner-Zähler schreibt deinen aktuellen Sekundenzähler live in riesigen Retro-Blockbuchstaben, die ausschließlich aus normalen Textzeichen (#, /, _, |) zusammengesetzt sind. Mit einem Klick kopierst du das aktuelle Retro-Banner in die Zwischenablage, um es Freunden oder in Chats zu schicken.",
      en: "A nostalgic nod to 1980s computing! ASCII Banner Counter renders your live second counter in giant retro block digits built purely out of plain text characters (#, /, _, |). One click copies the live banner to your clipboard to paste into chats or notes."
    },
    pendulum_wave: {
      de: "Die Pendelwellen-Maschine ist ein berühmtes Physik-Schauspiel: Eine Reihe von 15 leuchtenden Pendeln schwingt gleichzeitig, wobei jedes Pendel minimal schneller ist als sein Nachbar. Erst bilden sie eine glatte Welle, dann scheinbares Chaos, dann zwei und drei gegenläufige Wellen – bis sie nach exakt 60 Sekunden alle wieder perfekt in einer geraden Linie zusammentreffen! Einfach faszinierend.",
      en: "The Pendulum Wave Machine is a famous physics spectacle: 15 glowing pendulums swing together, each tuned slightly faster than the next. They morph from a single smooth wave into apparent chaos, then double and triple counter-waves – before snapping back into one straight line after exactly 60 seconds! Truly mesmerizing."
    },
    crystal_grow: {
      de: "Mit jeder Sekunde lagert sich hier ein neues leuchtendes Kristall-Teilchen an deine digitale Neon-Struktur an – ähnlich wie echte Schneeflocken oder Salzkristalle in der Natur wachsen! So entsteht im Laufe der Minuten ein ganz individueller, funkelnder Kristall, den du jederzeit neu ansetzen oder im Vollbild beim Wachsen beobachten kannst.",
      en: "Every second deposits a new glowing particle onto your digital crystal – mimicking how real snowflakes and mineral crystals grow in nature! Over minutes a unique sparkling crystal takes shape, which you can reset anytime or watch grow peacefully in fullscreen."
    },
    seismograph: {
      de: "Wie bei einem echten Erdbeben-Messgerät läuft hier ein glühender grüner Stift über ein endloses Zeit-Band. Jede normale Sekunde zeichnet einen kleinen gleichmäßigen Puls – doch sobald ein besonderes Zahlenmuster, eine runde Hunderter-Marke oder ein Klick passiert, schlägt die Nadel kräftig aus! So wird der Rhythmus der Zeit als lebendige Herzschlag-Linie sichtbar.",
      en: "Just like a real earthquake recorder, a glowing green needle traces across a scrolling paper tape. Each ordinary second draws a calm pulse – while special number patterns, round hundreds, or user clicks trigger dramatic spikes! Watch time's rhythm unfold as a living heartbeat line."
    },
    metronome: {
      de: "Ein echtes, präzises Musiker-Metronom direkt im Browser – komplett ohne Audiodateien! Stelle einfach dein gewünschtes Tempo in Schlägen pro Minute (BPM, z. B. 60 für exakt 1 Schlag pro Sekunde oder 120 für flottes Tempo) sowie die Taktart (4/4, 3/4 …) ein. Der erste Schlag jedes Takts wird klar betont, und ein leuchtendes Pendel zeigt dir den Takt zusätzlich optisch an.",
      en: "A crisp, accurate musician's metronome built right into your browser with zero audio files! Set any tempo in beats per minute (BPM, such as 60 for 1 beat per second or 120 for upbeat songs) and pick a time signature (4/4, 3/4 …). Beat 1 gets an accent click while a glowing pendulum swings in sync."
    },
    polyrhythm: {
      de: "Polyrhythmen entstehen, wenn zwei unterschiedliche Takte gleichzeitig laufen – zum Beispiel 3 Schläge gegen 4 Schläge im selben Zeitraum (wie in afrikanischer Trommelmusik oder moderner elektronischer Musik). Hier kreisen leuchtende Punkte auf ineinanderliegenden Ringen und erzeugen jedes Mal einen angenehmen Klang, wenn sie oben durchs Ziel laufen. Probiere einfach verschiedene Zahlenkombinationen aus und hör den faszinierenden Groove!",
      en: "Polyrhythms happen when two different beat counts run at once – like 3 beats against 4 in the same span. Glowing dots orbit nested rings and chime softly each time they cross the top marker. Experiment with different ratios and listen to the hypnotic grooves they create!"
    },
    morse_lamp: {
      de: "Dieses Modul verwandelt deinen aktuellen Sekundenzähler – oder jeden eigenen Wunschtext, den du eintippst – in echte internationale Morse-Signale (kurze Punkte und lange Striche). Du kannst das Signal sowohl als blinkende Neon-Signallampe beobachten als auch auf Wunsch als klassisches Funk-Piepsen anhören. Perfekt zum Ausprobieren von „SOS“ oder geheimen Botschaften!",
      en: "Convert your live second counter – or any custom message you type – into real international Morse code (short dots and long dashes). Watch the glowing neon signal lamp flash out the pattern and optionally hear classic radio beeps. Try typing 'SOS' or your own name!"
    },
    binaural_focus: {
      de: "Binaurale Beats sind ein spannendes Hörphänomen für Kopfhörer: Das linke und rechte Ohr bekommen zwei minimal unterschiedliche, sehr sanfte Töne (z. B. 200 Hz und 210 Hz), und das Gehirn nimmt den sanften Unterschied von 10 Hz als entspannendes Pulsieren wahr. Du kannst zwischen ruhigen Profilen für Fokus, Entspannung oder Kreativität wählen und die Lautstärke jederzeit stufenlos regeln.",
      en: "Binaural beats are a subtle headphone phenomenon: your left and right ears hear two slightly different gentle tones (e.g. 200 Hz and 210 Hz), and your brain perceives the 10 Hz difference as a soothing pulse. Choose presets for Focus, Relax, or Deep Calm and adjust volume freely."
    },
    step_sequencer: {
      de: "Ein eigener kleiner Drum-Computer im Neon-Look! Du siehst ein Raster aus 8 oder 16 Schritten für verschiedene elektronische Klänge (Bass-Kick, Snare, Hi-Hat, Synth-Ton). Klicke einfach einzelne Kästchen an, um sie einzuschalten, drücke auf Start – und schon läuft dein eigener selbst komponierter Rhythmus-Loop live aus dem Browser-Synthesizer!",
      en: "Your own mini neon drum machine! You'll see a step grid for Kick, Snare, Hi-Hat, and Synth notes. Simply click squares to turn beats on or off, hit Play, and enjoy your own live electronic groove synthesized right in the browser!"
    },
    singing_bowl: {
      de: "Der Klangschalen-Gong erzeugt per Klang-Synthese den warmen, lange nachklingenden Oberton einer echten tibetischen Meditations-Klangschale. Klicke direkt auf die leuchtende Schale für einen einzelnen beruhigenden Gong – oder aktiviere ein Intervall (z. B. alle 5 oder 15 Minuten), damit dich ein sanfter Klang im Alltag kurz durchatmen lässt.",
      en: "Meditation Singing Bowl synthesizes the warm, long-ringing overtones of a real Tibetan singing bowl. Click the glowing bowl for a single calming chime – or enable a gentle interval timer (such as every 5 or 15 minutes) as a peaceful mindfulness cue."
    },
    freq_lab: {
      de: "Im Frequenz- & Ton-Labor kannst du live erforschen, wie verschiedene Tonhöhen (gemessen in Hertz, Hz) tatsächlich klingen – vom tiefen Brummen (100 Hz) über den klassischen Kammerton A (440 Hz) bis zu hohen Pfeiftönen. Du kannst auch die Wellenform (weiche Sinuswelle, Retro-Rechteck, Sägezahn) umschalten und siehst die Schwingung gleichzeitig live als Welle gezeichnet.",
      en: "Explore how different sound pitches (measured in Hertz, Hz) actually sound – from a deep 100 Hz hum through concert A (440 Hz) up to crisp high tones. Switch waveforms (smooth sine, retro square, sawtooth) and watch the live audio wave form on screen."
    },
    speech_pacer: {
      de: "Perfekt für Präsentationen, Vorträge oder YouTube-Videos! Du gibst ein, wie lang dein Vortrag sein soll (z. B. 5 Minuten) und wie schnell du etwa sprichst. Der Taktgeber zeigt dir live einen großen ruhigen Fortschrittsbalken, wie viele Wörter du ungefähr schon gesagt haben solltest, und warnt farbig kurz vor Ablauf der Zeit – damit du immer entspannt im Zeitplan bleibst.",
      en: "Built for presentations, speeches, and YouTube videos! Enter your target duration (e.g. 5 minutes) and speaking pace. The pacer displays a calm progress bar, estimated word count milestone, and gentle color cues as time winds down so you stay effortlessly on schedule."
    },
    ships_bells: {
      de: "Auf historischen Segelschiffen wurden die Wachen alle 4 Stunden gewechselt – und jede vergangene halbe Stunde durch Schläge auf die Schiffsglocke („Glasen“) angekündigt: 1 Schlag nach 30 Minuten, bis zu 8 Glasen nach 4 Stunden! Dieses Modul zeigt dir live die aktuelle Seefahrts-Wache (z. B. Hunde- oder Morgenwache), die aktuelle Glasen-Zahl und lässt dich die Schiffsglocke auch direkt selbst anschlagen.",
      en: "On historic sailing ships, crew watches lasted 4 hours and each half-hour was announced by striking the ship's bell – from 1 bell after 30 minutes up to 8 bells at watch change! See the current nautical watch, live bell count, and ring the synthesized ship's bell yourself."
    },
    chord_oracle: {
      de: "Jede Sekunde wählt das Akkord-Orakel passend zu deinem Sekundenzähler einen wohlklingenden musikalischen Akkord (Dur, Moll, Septakkord …) aus und zeigt dir seine Noten an. Mit einem Klick kannst du dir den „Klang genau dieser Sekunde“ live vorspielen lassen – eine wunderbare Inspirationsquelle für Musikfreunde oder einfach zum Genießen.",
      en: "Every second, the Chord Oracle selects a musical chord (major, minor, seventh …) derived from your live counter and displays its notes. Click to hear the 'harmony of this exact second' synthesized live – great for musical inspiration or pure curiosity."
    },
    math_sprint: {
      de: "Ein flotter 60-Sekunden-Kopfrechen-Sprint fürs Gehirn-Jogging! Nach dem Klick auf Start erscheinen einfache bis mittelschwere Rechenaufgaben (+, −, ×), und du hast exakt eine Minute Zeit, so viele wie möglich richtig zu lösen. Jede richtige Antwort bringt Punkte, falsche bremsen kurz – und am Ende wird dein persönlicher 60-Sekunden-Rekord gespeichert.",
      en: "A brisk 60-second mental math sprint for quick brain training! Hit Start and solve as many addition, subtraction, and multiplication questions as you can in one minute. Correct answers build your score and beat your saved personal record."
    },
    typing_speed: {
      de: "Wie schnell tippst du eigentlich auf deiner Tastatur? Bei diesem Tipp-Tempo-Test erscheint ein kurzer Satz (auf Deutsch oder Englisch), und sobald du den ersten Buchstaben tippst, läuft die Stoppuhr los. Am Ende erfährst du genau deine Tipp-Geschwindigkeit in Wörtern pro Minute (WPM) sowie deine Treffer-Genauigkeit in Prozent – inklusive Bestwert-Speicherung.",
      en: "How fast can you type? A short sentence appears (matching your active language), and the timer starts the instant you press the first key. When you finish, see your exact typing speed in Words Per Minute (WPM) and accuracy percentage – with personal bests saved."
    },
    prime_hunter: {
      de: "Ein rasant-spaßiges Mathe-Arcade-Spiel: Es erscheinen laufend Zahlen auf dem Bildschirm, und du musst blitzschnell entscheiden – ist das eine echte Primzahl (nur durch 1 und sich selbst teilbar, wie 17 oder 29) oder nicht (wie 21 = 3×7)? Richtige Klicks geben Punkte und bauen deine Serie aus, bevor die Zeit abläuft!",
      en: "A snappy math arcade game: numbers pop up quickly and you must decide on the spot – is it a true prime number (like 17 or 29) or composite (like 21 = 3×7)? Correct calls build your streak and score before time runs out!"
    },
    time_vault: {
      de: "Du stehst vor einem digitalen Neon-Tresor mit einem geheimen 3- oder 4-stelligen Zahlencode! Gib deinen Tipp ein, und der Tresor verrät dir nach jedem Versuch sofort, welche Ziffern schon an der richtigen Stelle sitzen und welche zwar im Code vorkommen, aber noch verschoben sind (wie beim Klassiker Mastermind). Knacke den Tresor in möglichst wenigen Versuchen und schlage deine Bestzeit!",
      en: "Crack a glowing neon safe locked by a secret digit code! After each guess, the vault tells you which digits are in the exact right spot and which are in the code but misplaced (just like classic Mastermind). Unlock the vault in as few attempts and seconds as possible!"
    }
  });
})(window.NeonChronos = window.NeonChronos || {});
