/* ==========================================================================
   NEON CHRONOS – Laienverständliche Modul-Erklärungen Teil 1 (#1–#50, DE/EN)
   ========================================================================== */
(function (NC) {
  "use strict";
  NC.guideData = NC.guideData || {};

  Object.assign(NC.guideData, {
    milestones: {
      de: "Dieses Modul zeigt dir alle großen runden Wegmarken deines Sekundenzählers – von den ersten 100 Sekunden bis zu einer ganzen Milliarde Sekunden (über 31 Jahre!). Bei jeder Marke siehst du sofort, ob du sie bereits geknackt hast, wie viel Prozent schon geschafft sind und wie lange es bis zum nächsten großen Meilenstein noch dauert. Sobald ein Meilenstein erreicht wird, leuchtet er dauerhaft auf und dein Zähler feiert diesen Moment. Ideal für alle, die gerne klare Etappenziele vor Augen haben.",
      en: "This module shows all the big milestone targets of your second counter – from your first 100 seconds all the way to one billion seconds (over 31 years!). For each milestone you can immediately see whether you reached it, your current percentage, and the remaining time. Whenever you cross a milestone, it lights up permanently and celebrates the moment. Perfect if you enjoy watching tangible progress toward big round numbers."
    },
    goals: {
      de: "Hier kannst du dir ganz eigene Wunsch-Ziele und persönliche Countdowns anlegen – zum Beispiel „500.000 Sekunden erreichen“ oder ein wichtiges Datum wie deinen nächsten Urlaub. Im unteren Teil findest du außerdem das Zeitreise-Orakel: Gib einfach eine beliebige zukünftige Sekundenzahl ein und sieh auf die Sekunde genau, an welchem Datum und zu welcher Uhrzeit dein Zähler sie erreichen wird. Umgekehrt kannst du auch ein künftiges Datum wählen und erfahren, wie hoch dein Zähler dann steht. Jedes Orakel-Ergebnis lässt sich mit einem Klick direkt als Ziel speichern.",
      en: "Here you can create your own custom goals and personal countdowns – such as reaching 500,000 seconds or counting down to an upcoming trip. Below that sits the Time-Travel Oracle: enter any future number of seconds to see the exact date and time your counter will hit it. You can also work in reverse by picking a future date to see what your counter will read then. Any oracle result can be saved as a tracked goal with a single click."
    },
    archive: {
      de: "Dein persönliches Sammelalbum für besondere Zahlenmomente und Erfolge! Immer wenn dein Zähler eine besondere Zahl wie eine Schnapszahl (z. B. 222.222), ein Palindrom (vorwärts wie rückwärts gleich) oder eine Zweierpotenz passiert, wird sie hier festgehalten – sogar mit Markierung, ob du sie live „gefangen“ hast. Zusätzlich siehst du hier alle 10 Chronos-Ränge, seltene Zeit-Relikte und geheime Erfolge zum Freischalten. So wird aus dem einfachen Zählen eine echte Langzeit-Sammlung.",
      en: "Your personal collector's album for special number moments and achievements! Whenever your counter crosses a rare number like a repdigit (such as 222,222), a palindrome (reads the same backwards), or a power of two, it gets logged here – including whether you caught it live. You can also browse all 10 Chronos ranks, rare time relics, and hidden badges to unlock. It turns passive counting into a rewarding long-term collection."
    },
    capsule: {
      de: "Die Zeitkapsel ist dein persönliches Erinnerungsbuch auf Sekundenbasis. Mit einem Klick frierst du deinen aktuellen Zählerstand zusammen mit einer kurzen Notiz ein – zum Beispiel „Neues Jahr gestartet“ oder „Erster Tag im neuen Job“. Ab diesem Moment siehst du bei jedem gespeicherten Eintrag live, wie viele Sekunden, Tage oder Jahre seit genau diesem Augenblick bereits vergangen sind. Alles bleibt privat und dauerhaft in deinem Browser gespeichert.",
      en: "The Time Capsule is your personal second-accurate memory vault. With one click you freeze your current counter value along with a short note – such as 'Started a new project' or 'First day of vacation'. From then on, each saved entry ticks live to show exactly how many seconds, days, or years have passed since that moment. Everything stays private and permanently stored in your browser."
    },
    chronicle: {
      de: "Die Chronik wertet still im Hintergrund deine Besuche aus und zeigt sie dir in verständlichen Statistiken. Du siehst, wie oft du schon hier warst, wie lang deine aktuelle Besuchs-Serie (Streak) ist, zu welchen Tageszeiten du am liebsten vorbeischaust und eine farbige 16-Wochen-Aktivitätskarte. Außerdem ermittelt das Modul deinen persönlichen „Zeit-Typ“ (z. B. Nacht-Eule oder Frühaufsteher). Von hier kannst du auch jederzeit dein schickes „Chronos Wrapped“-Rückblick-Poster öffnen.",
      en: "The Chronicle quietly summarizes your visits into clear, friendly statistics. You can see your total visits, your current daily streak, which times of day you visit most, and a colorful 16-week activity heatmap. It also assigns you a personal time archetype (like Night Owl or Early Bird). From here you can also open your shareable 'Chronos Wrapped' summary card anytime."
    },
    yearcount: {
      de: "Dieses Modul zeigt dir live in zwei großen Neon-Kacheln, wie viele Sekunden im aktuellen Jahr schon vergangen sind und wie viele Sekunden noch bis zum nächsten 1. Januar übrig bleiben. Darunter füllt sich ein Jahres-Fortschrittsbalken in Echtzeit Prozent für Prozent. Kurz vor Mitternacht am 31. Dezember verwandelt sich das Modul automatisch in einen spannenden Silvester-Countdown mit Neujahrs-Feuerwerk-Banner. Perfekt zum Laufenlassen am Silvesterabend!",
      en: "This module shows two big live neon counters: how many seconds have already elapsed in the current year and how many seconds remain until January 1st. Underneath, a year progress bar fills up continuously in real time. Right before midnight on December 31st, it automatically turns into an exciting New Year's Eve countdown with a celebration banner. Great for leaving open on New Year's Eve!"
    },
    numlab: {
      de: "Das Zahlen-Labor zerlegt deinen aktuellen Sekundenzähler jede Sekunde live in spannende mathematische Schreibweisen. Du siehst deine Sekundenzahl gleichzeitig als Computer-Binärzahl (nur aus 0 und 1), als Hexadezimalzahl, als Oktalzahl, in römischen Ziffern und sogar als Morse-Code. Außerdem prüft ein Live-Detektor jede Sekunde, ob deine aktuelle Zahl zufällig eine echte Primzahl ist. So entdeckst du spielerisch, wie Computer und die Antike Zahlen darstellen.",
      en: "The Number Lab translates your live second counter every second into fascinating number formats. You can watch your count simultaneously in computer binary (zeros and ones), hexadecimal, octal, Roman numerals, and even Morse code. A live detector also checks every second whether your current number happens to be a prime number. It's a fun way to see how computers and ancient civilizations write numbers."
    },
    timebars: {
      de: "Wie viel Prozent des heutigen Tages, der aktuellen Woche, des Monats und des gesamten Jahres sind eigentlich schon vorbei? Dieses Modul beantwortet genau das mit vier glühenden Fortschrittsbalken, die sich jede Sekunde sichtbar weiterbewegen. Du bekommst sofort ein Gefühl dafür, wie schnell ein Tag oder ein ganzes Jahr tatsächlich dahinfließt. Besonders eindrucksvoll wirkt dieses Modul im Vollbild-Modus nebenbei am Schreibtisch.",
      en: "What percentage of today, this week, this month, and this whole year has already passed? This module answers that with four glowing progress bars that advance noticeably every second. It gives you an instant visual intuition for how quickly a day or year flows by. It looks especially striking when left running in fullscreen mode on your desk."
    },
    visualizer: {
      de: "Der Visualisierer macht das Vergehen der Sekunden als leuchtende Neon-Grafik sichtbar. Du kannst zwischen drei Ansichten umschalten: einer echten Binär-Uhr aus leuchtenden Punkten, einem pulsierenden Neon-Oszilloskop und einem kreisenden Sekunden-Radar. Jede einzelne Sekunde löst dabei eine flüssige Bewegung auf der Zeichenfläche aus. Ideal, wenn du NEON CHRONOS einfach als futuristische Dekoration laufen lassen möchtest.",
      en: "The Visualizer turns passing seconds into living neon graphics. You can switch between three modes: a real binary dot clock, a pulsing neon oscilloscope wave, and a sweeping second radar. Every passing second drives smooth motion on the live canvas. Ideal if you want to leave NEON CHRONOS running as futuristic desk art."
    },
    worldclock: {
      de: "Mit der Weltzeit behältst du mehrere Zeitzonen rund um den Globus gleichzeitig im Blick – alle sekundengenau synchronisiert. Du siehst sofort, ob es in Tokio, New York, London oder Sydney gerade Tag oder Nacht ist und wie viele Stunden Unterschied zu deiner Ortszeit bestehen. Über das Auswahlmenü kannst du jederzeit neue Städte hinzufügen oder wieder entfernen. Deine gewählte Städte-Liste bleibt natürlich lokal gespeichert.",
      en: "World Clock lets you monitor multiple time zones across the globe simultaneously, all ticking to the exact second. You immediately see whether it's day or night in Tokyo, New York, London, or Sydney along with the exact hour offset from your local time. You can add or remove cities anytime from the dropdown list. Your custom city lineup is automatically saved locally."
    },
    lifesec: {
      de: "Wie viele Sekunden lebst du eigentlich schon auf dieser Erde? Gib einfach dein Geburtsdatum (und optional deine Geburtsuhrzeit) ein, und das Modul zählt dein exaktes Alter live Sekunde für Sekunde hoch! Zusätzlich berechnet es dir sofort den genauen Tag deines nächsten großen Lebens-Jubiläums – zum Beispiel deine 1. Milliarde Lebenssekunden (die „Gigasekunde“ um den 31. Geburtstag) oder 2 Milliarden Sekunden. Deine Eingabe verlässt niemals deinen eigenen Computer.",
      en: "How many seconds have you actually been alive on Earth? Simply enter your birth date (and optionally birth time) and watch your exact age tick upward second by second! It also calculates the exact date of your next huge life milestone – like your 1-billion-second 'Gigasecond' around age 31 or 2 billion seconds. Your birth date never leaves your own device."
    },
    moon: {
      de: "Dieses Modul zeigt dir die aktuelle Mondphase als grafisch gezeichneten Mond samt Beleuchtungsgrad in Prozent und genauem Mondalter in Tagen. Du siehst auf einen Blick, ob der Mond gerade zunimmt oder abnimmt und wie viele Tage es noch bis zum nächsten Vollmond und Neumond dauert. Alle Berechnungen laufen komplett offline mit astronomischen Formeln – ohne Internetverbindung.",
      en: "This module renders the current lunar phase graphically alongside its exact illumination percentage and lunar age in days. You can tell at a glance whether the moon is waxing or waning and how many days remain until the next full moon and new moon. Everything is computed offline using astronomical formulas with no internet needed."
    },
    datecalc: {
      de: "Ein praktischer Alltagshelfer für alle Datumsfragen: Wähle einfach zwei beliebige Daten (Start und Ende), und der Rechner zeigt dir sofort den genauen Abstand in Jahren, Monaten, Tagen, Stunden und Sekunden. Außerdem kannst du zu einem Datum eine bestimmte Anzahl Tage addieren oder abziehen, um z. B. Fristen oder Jubiläen auszurechnen. Alles reagiert sofort live beim Tippen.",
      en: "A handy everyday helper for date math: pick any two dates (start and end) and immediately see the exact span in years, months, days, hours, and seconds. You can also add or subtract a number of days from any date to figure out deadlines or anniversaries. Everything updates live as you adjust the inputs."
    },
    timeline: {
      de: "Der Zeitstrahl zeichnet deine gesamte bisherige Reise mit NEON CHRONOS als chronologische Linie – vom allerersten Start-Sekundenmoment über deine geknackten Meilensteine bis zu deinen Zeitkapsel-Einträgen. Mit dem Button „Zeitraffer abspielen“ kannst du deine persönliche Geschichte sogar wie einen kleinen Film in wenigen Sekunden noch einmal an dir vorbeiziehen lassen. Je länger du NEON CHRONOS nutzt, desto reicher wird dein Zeitstrahl.",
      en: "The Timeline plots your entire journey with NEON CHRONOS along a chronological line – from your very first start second through unlocked milestones and Time Capsule memories. Click 'Play Timelapse' to watch your personal history replay like a short movie in just a few seconds. The longer you use NEON CHRONOS, the richer your timeline becomes."
    },
    trackers: {
      de: "Manchmal möchte man neben dem großen Hauptzähler noch kleinere eigene Ereignisse verfolgen – zum Beispiel „Tage seit dem letzten Kaffee“, „Tage ohne Rauchen“ oder „Seit dem Einzug“. Hier kannst du beliebig viele eigene Begleit-Zähler anlegen, die alle unabhängig voneinander live mitzählen. Du kannst jeden Begleit-Zähler benennen, neu starten oder wieder löschen, und alle bleiben im Browser gespeichert.",
      en: "Sometimes you want to track personal side events alongside the main counter – like 'Days since moving in', 'Days smoke-free', or 'Since starting the gym'. Here you can create multiple independent side trackers that all count live in real time. Each tracker can be named, reset, or removed anytime, and all are saved locally."
    },
    countdowns: {
      de: "Mit den Event-Countdowns legst du eine übersichtliche Liste aller Termine an, auf die du dich freust – Geburtstage, Konzerte, Urlaube oder wichtige Abgaben. Jeder Eintrag tickt sekundengenau rückwärts bis zum großen Moment und zeigt den Fortschritt als Balken an. Ist ein Termin erreicht, wird er freundlich als „Erreicht“ markiert. So hast du alle wichtigen Countdowns an einem Ort.",
      en: "Event Countdowns let you build a clean list of every upcoming event you're looking forward to – birthdays, concerts, trips, or deadlines. Each entry ticks down to the exact second with a visual progress bar. Once the target time arrives, it switches cleanly to a completed state. A great way to keep all your big dates in one place."
    },
    pomodoro: {
      de: "Der Fokus-Timer nutzt die bewährte Pomodoro-Technik für konzentriertes Arbeiten oder Lernen: Standardmäßig arbeitest du 25 Minuten fokussiert am Stück und machst danach 5 Minuten bewusst Pause. Du kannst die Minuten-Längen frei anpassen, den Timer starten, pausieren oder zurücksetzen, und am Ende jeder Phase ertönt auf Wunsch ein sanfter Signalton. Außerdem zählt das Modul mit, wie viele Fokus-Runden du heute und insgesamt schon gemeistert hast.",
      en: "The Focus Timer uses the proven Pomodoro technique for distraction-free work or study: by default you focus for 25 minutes and then take a 5-minute break. You can customize both durations, start, pause, or reset anytime, and hear a gentle chime when a session finishes. It also keeps track of how many focus rounds you've completed today and in total."
    },
    interval: {
      de: "Ein flexibler Intervall-Timer für Sport, Workouts (HIIT), Kochen oder Lern-Sprints. Du stellst einfach ein, wie viele Sekunden die aktive Phase dauert, wie lang die Pause ist und wie viele Runden du absolvieren möchtest. Nach dem Start wechselt der Timer automatisch zwischen Aktiv- und Pausenphase, zeigt die aktuelle Runde groß an und signalisiert jeden Wechsel akustisch. So kannst du trainieren, ohne ständig auf die Uhr zu schauen.",
      en: "A flexible interval timer built for workouts (HIIT), stretching, cooking, or study sprints. Simply set your work duration, rest duration, and total number of rounds. Once started, it automatically cycles between work and rest, displays the active round clearly, and chimes on every switch. Great for training hands-free."
    },
    stopwatch: {
      de: "Eine klassische, hochpräzise digitale Stoppuhr auf die Hundertstelsekunde genau! Mit „Start“, „Runde“ und „Reset“ kannst du Zeiten messen und beliebig viele Zwischenzeiten (Rundenzeiten) in einer übersichtlichen Liste festhalten. Die schnellste und langsamste Runde lassen sich sofort vergleichen. Perfekt für kleine Experimente, Spiele oder Alltags-Zeitmessungen.",
      en: "A classic, high-precision digital stopwatch accurate to the hundredth of a second! Use Start, Lap, and Reset to time anything and record as many split laps as you need in a clear list. It makes comparing lap times effortless. Handy for everyday timing, sports drills, or quick experiments."
    },
    workday: {
      de: "Wann ist endlich Feierabend? Stelle einmal deine normale Arbeits- oder Schulzeit ein (z. B. 08:00 bis 17:00 Uhr), und der Feierabend-Balken zeigt dir jede Sekunde live, wie viel Prozent deines Arbeitstages schon geschafft sind und wie viele Sekunden noch bis zum Feierabend bleiben. Vor Arbeitsbeginn zählt er bis zum Start herunter, nach Feierabend wünscht er dir einen entspannten Abend. Ein beliebter Motivations-Klassiker fürs Büro!",
      en: "How long until the workday is over? Set your usual start and end times (e.g. 08:00 to 17:00) and the Workday Bar shows live every second what percentage of your day is complete and how many seconds remain until clock-out. Before work it counts down to start time, and afterwards it wishes you a relaxing evening. A fun desk companion!"
    },
    breathe: {
      de: "Der Atem-Puls ist eine kleine Ruhe-Insel mitten im Alltag. Ein sanft leuchtender Neon-Kreis dehnt sich langsam aus und zieht sich wieder zusammen und führt dich dabei durch bewährte Atemrhythmen wie die entspannende 4-7-8-Atmung oder Box-Breathing (4-4-4-4). Du wählst einfach dein Tempo, klickst auf Start und atmest ruhig im Takt des Kreises ein, hältst kurz inne und atmest wieder aus. Perfekt für eine 2-Minuten-Pause zum Abschalten.",
      en: "Breath Pulse is a calm oasis right inside your browser. A softly glowing neon circle expands and contracts to guide you through proven breathing patterns like 4-7-8 relaxation breathing or 4-4-4-4 Box Breathing. Just pick a rhythm, press Start, and inhale, hold, and exhale along with the visual pulse. Ideal for a quick two-minute reset."
    },
    timegame: {
      de: "Wie gut ist dein inneres Zeitgefühl wirklich? Bei diesem kleinen Geschicklichkeitsspiel wählst du eine Zielzeit (5, 10 oder 30 Sekunden), klickst auf Start – und die Uhr wird absichtlich ausgeblendet! Jetzt musst du im Kopf mitzählen und genau dann auf „Stopp“ drücken, wenn du glaubst, die Zeit sei exakt um. Das Spiel misst deine Abweichung auf die Millisekunde und speichert deine persönlichen Bestwerte.",
      en: "How accurate is your internal sense of time? In this quick skill game you choose a target (5, 10, or 30 seconds), press Start – and the clock deliberately hides! Count silently in your head and hit Stop at the exact moment you think time is up. The game measures your accuracy to the millisecond and saves your personal bests."
    },
    sniper: {
      de: "Sekunden-Sniper ist ein spannendes Reaktionsspiel rund um den exakten Sekundenwechsel. Ein schneller Millisekunden-Balken rast von 0 bis 999 ms – deine Aufgabe ist es, den Auslöser genau dann zu drücken, wenn die Anzeige möglichst nah bei 000 ms (dem perfekten Volltreffer) steht! Triffst du präzise genug, baut sich eine Treffer-Serie (Combo) auf und du verdienst Chronos-Sterne. Leicht zu verstehen, aber erstaunlich fesselnd!",
      en: "Second Sniper is a fast reflex game built around hitting the exact turn of the second. A rapid millisecond bar sweeps from 0 to 999 ms – your goal is to click right as it hits 000 ms for a bullseye! Precise hits build up your combo streak and earn Chronos Stars. Simple to grasp, surprisingly addictive!"
    },
    reflex: {
      de: "Hier testest du deine reine menschliche Reaktionszeit – ähnlich wie beim Formel-1-Start! Klicke auf Start und warte ruhig, solange das Feld dunkel oder rot leuchtet. Sobald das Signal plötzlich auf leuchtendes Neon-Grün umspringt, musst du so blitzschnell wie möglich klicken. Das Modul misst dein Tempo in Millisekunden (ein guter Wert liegt um 200–250 ms) und merkt sich deinen persönlichen Rekord.",
      en: "Test your pure human reaction speed – just like a Formula 1 race start! Press Start and wait patiently while the signal is armed. The instant it flashes bright neon green, click as fast as you can. Your reaction time is measured in milliseconds (around 200–250 ms is quick!) and your personal record is saved."
    },
    rhythm: {
      de: "Kannst du einen gleichmäßigen Takt halten, auch wenn die Musik aufhört? Beim Rhythmus-Puls hörst und siehst du zunächst ein paar Taktschläge als Vorgabe – danach musst du den Rhythmus exakt im gleichen Tempo weiterklicken. Je gleichmäßiger deine Abstände sind, desto höher steigst du im Level auf. Ein tolles kleines Musik- und Konzentrationsspiel.",
      en: "Can you keep a steady beat after the guide stops? Rhythm Pulse first plays and flashes a few reference beats, then asks you to tap along at the exact same tempo. The steadier your timing, the higher your level climbs. A fun mini-game for focus and musical feel."
    },
    quiz: {
      de: "Im Zeit-Quiz testest du dein Allgemeinwissen rund um Uhren, Kalender, Geschichte, Astronomie und kuriose Zeit-Fakten. Du bekommst immer eine Frage mit vier Antwortmöglichkeiten und erfährst sofort, ob du richtig lagst. Für richtige Antworten sammelst du Punkte und schlägst deinen eigenen Highscore. Ideal für zwischendurch, um nebenbei spannende Zeit-Fakten zu lernen!",
      en: "Put your knowledge of clocks, calendars, history, astronomy, and quirky time facts to the test. Each round presents a multiple-choice question with four answers and instant feedback. Correct answers build your score and beat your personal best. Great for learning fun time trivia in short breaks!"
    },
    puzzle: {
      de: "Der Muster-Knacker ist ein kleines Zahlenrätsel für zwischendurch: Du siehst eine Zahlenreihe, die einer bestimmten logischen Regel folgt (zum Beispiel immer +7, Verdopplung oder Fibonacci-Zahlen) – aber die nächste Zahl fehlt! Knobel heraus, welche Zahl die Reihe fortsetzt, und tippe deine Lösung ein. Jedes gelöste Rätsel zählt zu deiner Rätsel-Statistik und trainiert spielerisch dein logisches Denken.",
      en: "Pattern Cracker is a bite-sized number puzzle: you're shown a sequence that follows a hidden rule (such as adding a constant, doubling, or Fibonacci steps) with the final number missing! Figure out the logic and type the next number to solve it. Every solved puzzle adds to your stats and sharpens your pattern recognition."
    },
    challenges: {
      de: "Für extra Langzeitmotivation stellt dir dieses Modul jeden Tag und jede Woche kleine, gut schaffbare Aufgaben – zum Beispiel „2 Minuten live zuschauen“, „Ein Minispiel spielen“ oder „Einen Logbuch-Eintrag schreiben“. Sobald du eine Aufgabe erfüllt hast, kannst du sie mit einem Klick abhaken und dir Chronos-Sterne als Belohnung abholen. Die Sterne kannst du später im Sternen-Shop für coole visuelle Extras ausgeben.",
      en: "For extra long-term motivation, this module gives you fresh daily and weekly mini-quests – like watching live for 2 minutes, playing a mini-game, or writing a journal entry. Once completed, click to claim your Chronos Stars reward. You can spend those stars in the Star Shop on fun cosmetic upgrades."
    },
    shop: {
      de: "Im Chronos-Sternen-Shop (jederzeit auch direkt über den Button „★ SHOP“ als eigenes Fenster erreichbar!) tauschst du deine erspielten ★ Chronos-Sterne gegen 41 rein optische Personalisierungs-Extras ein – 100 % kostenlos und ohne echtes Geld! In 10 Kategorien gestaltest du NEON CHRONOS nach deinem Geschmack: 10 exklusive Farb-Themes (u. a. Synthwave, Matrix, Vulkan-Glut, Sakura-Neon, Tiefsee, Retro Schwarz-Weiß, Steampunk, Gold-Obsidian), 6 Ziffern-Stile (7-Seg LED, Retro CRT, Flip-Clock, Nixie-Röhre, Cyber-Outline, Luxus-Chronograph), 3 Ziffern-Farbverläufe, 4 animierte Rahmen für die Zähler-Box, 5 Live-Hintergründe (Wellen, Matrix, Polarlicht, Glühwürmchen, Synthwave-Horizont), 2 Sekunden-Tick-Effekte, 3 Feier-Partikelformen (Sterne, Feuerwerk-Ringe, Eis-Kristalle), 3 Zeitkachel-Designs, 2 Titel-/Motto-Veredelungen sowie 3 Prestige-Extras inkl. Meister-Krone 👑 und Ewigem Chronos-Rahmen ♾️. Alle gekauften Extras lassen sich jederzeit beliebig kombinieren oder wieder ausschalten – dein Sekundenzähler bleibt dabei natürlich immer unberührt.",
      en: "In the Chronos Star Shop (also openable anytime as its own window via the '★ SHOP' button!), spend your earned ★ Chronos Stars on 41 pure visual customization extras – 100% free with zero real money! Shape NEON CHRONOS across 10 categories: 10 exclusive color themes (Synthwave, Matrix, Volcano Ember, Sakura Neon, Deep Sea, Retro Monochrome, Steampunk, Gold Obsidian, etc.), 6 digit styles (7-Seg LED, Retro CRT, Flip-Clock, Nixie Tube, Cyber Outline, Luxury Chronograph), 3 counter gradients, 4 animated counter frames, 5 live backgrounds (Waves, Matrix, Aurora, Fireflies, Synthwave Grid), 2 second-tick effects, 3 celebration particle shapes (Stars, Firework Rings, Ice Crystals), 3 time-card designs, 2 title/motto finishes, plus 3 Prestige icons including the Master Crown 👑 and Eternal Chronos Frame ♾️. Mix, match, or toggle any unlocked item anytime – your total second counter is never touched."
    },
    journal: {
      de: "Das Logbuch ist dein persönliches kleines Tagebuch direkt in NEON CHRONOS. Du wählst ein passendes Stimmungs-Symbol (z. B. motiviert, entspannt, kreativ), schreibst einen kurzen Gedanken dazu und speicherst den Eintrag samt genauem Datum und aktuellem Zählerstand. Über die Stimmungs-Filter findest du alte Einträge jederzeit blitzschnell wieder. Alles bleibt ausschließlich lokal auf deinem Gerät.",
      en: "The Journal is your private mini-diary right inside NEON CHRONOS. Pick a mood icon (motivated, calm, creative, etc.), jot down a quick thought, and save it stamped with the exact date and your counter value. Mood filter chips let you browse past entries effortlessly. Everything stays strictly local on your device."
    },
    organism: {
      de: "Der Chronos-Organismus ist ein lebendiger, leuchtender Neon-Fraktalbaum, der buchstäblich mit deiner Zeit mitwächst! Je mehr Sekunden auf deinem Zähler stehen, desto mehr Äste, Verästelungen und leuchtende Spitzen entwickelt deine persönliche Licht-Pflanze – jede Sekunde pulsiert sie leicht im Takt der Zeit. Mit den Knöpfen darunter kannst du die Form oder Wachstumsansicht erkunden. Ein faszinierendes Stück digitale Naturkunst.",
      en: "The Chronos Organism is a living glowing neon fractal tree that literally grows along with your elapsed time! The higher your counter climbs, the more branches, twigs, and glowing tips your digital light-plant develops, pulsing gently with every second. Use the controls below to explore its growth and structure. A mesmerizing piece of generative nature art."
    },
    planets: {
      de: "Vergeht Zeit überall im Universum gleich schnell? Nein! Dieses Modul rechnet deinen Sekundenzähler in echte Marstage („Sols“), volle Umrundungen der Raumstation ISS um die Erde und in andere Planetenjahre um. Zusätzlich zeigt es dir Einsteins echte Relativitätstheorie live: Wie viele Mikrosekunden schneller oder langsamer die Atomuhren in GPS-Satelliten oben im All im Vergleich zu deiner Uhr auf der Erde ticken!",
      en: "Does time pass at the same speed everywhere in the universe? No! This module converts your counter into Martian days ('Sols'), full International Space Station orbits around Earth, and planetary years. It also shows Einstein's real relativity live: how many microseconds faster GPS satellite clocks tick in orbit compared to clocks on Earth!"
    },
    melody: {
      de: "Dieses Modul verwandelt die Ziffern deines Sekundenzählers live in harmonische Musik – ganz ohne heruntergeladene Audiodateien, rein über den eingebauten Synthesizer deines Browsers! Jede Ziffer (0 bis 9) wird einer passenden Note einer wohlklingenden Tonleiter (z. B. Pentatonik) zugeordnet. Du kannst die Melodie einmalig abspielen oder den Auto-Takt einschalten, sodass dein Zähler jede Sekunde wie ein kleines Sci-Fi-Musikinstrument klingt.",
      en: "This module turns the digits of your second counter into live harmonic music – with zero audio files, powered purely by your browser's built-in synthesizer! Each digit (0 to 9) maps to a pleasant note on a musical scale like pentatonic. Play the melody on demand or enable Auto-Tick so your counter plays like a gentle sci-fi instrument every second."
    },
    history: {
      de: "Was wäre, wenn jede Sekunde auf deinem Zähler einem ganzen Jahr (oder 100 Jahren) Weltgeschichte entspräche? Die Sekunden-Zeitreise rechnet deinen Zähler genau so um und zeigt dir, in welcher historischen Epoche du dich gerade befindest – vom Urknall über die Dinosaurier, das alte Ägypten und das Mittelalter bis in die moderne Raumfahrt! Oben kannst du den Maßstab (1 Jahr, 100 Jahre oder 1.000 Jahre pro Sekunde) frei umschalten.",
      en: "What if every second on your counter equaled a whole year (or 100 years) of history? History Time-Travel translates your count into a cosmic timeline and shows which historical era you've reached – from the Big Bang and dinosaurs through Ancient Egypt and the Middle Ages to modern spaceflight! Switch scales freely between 1, 100, or 1,000 years per second."
    },
    fingerprint: {
      de: "Jede einzelne Zahl erzeugt hier ein völlig einmaliges, symmetrisches Neon-Mandala – deinen persönlichen „Fingerabdruck der Sekunde“. Im Live-Modus verwandelt sich das Kunstwerk jede Sekunde passend zum aktuellen Zählerstand. Du kannst den Modus aber auch einfrieren, eine persönliche Glückszahl oder dein Geburtsjahr eingeben und das entstandene Kunstwerk mit einem Klick als hochauflösendes PNG-Hintergrundbild herunterladen!",
      en: "Every single number generates a one-of-a-kind symmetrical neon mandala – a unique 'fingerprint' of that exact second. In Live mode the artwork morphs every second along with your counter. You can also freeze it, type any lucky number or birth year, and download the resulting artwork as a crisp PNG wallpaper with one click!"
    },
    orbit: {
      de: "Die Orbit-Station ist dein entspanntes Langzeit-Aufbauspiel im Hintergrund: Jede real vergangene Sekunde schenkt dir 1 Blitz Chronos-Energie – ganz ohne Stress und ohne deinen Sekundenzähler zu verändern. Mit dieser Energie baust und verbesserst du nach und nach bis zu 18 faszinierende Weltraum-Strukturen (vom kleinen Satelliten über die Mondstation bis zur Mega-Ringwelt und Äonen-Zitadelle) in jeweils 5 Ausbaustufen. Oben siehst du live, wie deine animierte Raumstation um deinen Planeten immer prächtiger wächst!",
      en: "Orbit Station is a relaxed long-term space builder: every real elapsed second grants you 1 bolt of Chronos Energy without ever touching your counter. Spend that energy to build and upgrade up to 18 sci-fi space structures – from scout satellites and moon bases to a Mega Ringworld and Aeon Citadel – across 5 tiers each. Watch your animated orbital station grow richer around your planet in real time!"
    },
    multi_compare: {
      de: "Wie groß ist dein Zähler eigentlich im Vergleich zu bekannten Zeitspannen? Dieses Modul stellt deinen aktuellen Stand direkt neben berühmte Referenzen – zum Beispiel die Länge eines Spielfilms, eines Marathonlaufs, einer Mondmission oder eines ganzen Menschenlebens – und erlaubt dir auch eigene Vergleichswerte anzulegen. So werden große Sekundenzahlen sofort greifbar und anschaulich.",
      en: "How big is your counter compared to familiar real-world spans? This module compares your live count against recognizable benchmarks – like a feature movie, a marathon, a Moon mission, or a human lifetime – and lets you add custom comparisons too. It makes large numbers of seconds instantly intuitive."
    },
    screensaver: {
      de: "Das Bildschirmschoner-Studio verwandelt NEON CHRONOS in einen edlen Vollbild-Schreibtisch-Schoner. Du kannst zwischen ruhigen, augenschonenden Neon-Ansichten wählen, die deine Zeit und deinen Zähler sanft über den Bildschirm bewegen (um Einbrennen auf OLED-Monitoren zu vermeiden). Ein Klick startet die Show, und jede Bewegung oder Taste beendet sie wieder.",
      en: "Screensaver Studio turns NEON CHRONOS into a sleek fullscreen desk screensaver. Pick calm, eye-friendly neon views that gently drift your clock and counter across the screen (helping prevent OLED burn-in). One click launches it, and any key or click exits cleanly."
    },
    custom_alarms: {
      de: "Hier kannst du eigene Signal-Regeln festlegen: Zum Beispiel „Gib mir Bescheid, wenn mein Zähler genau 250.000 erreicht“ oder „Klingel heute um 16:30 Uhr“. Sobald eine deiner Regeln zutrifft, meldet sich NEON CHRONOS mit einer deutlichen Benachrichtigung und auf Wunsch einem sanften Signalton. Alle Regeln bleiben lokal gespeichert und lassen sich einzeln ein- oder ausschalten.",
      en: "Create custom alert rules here – such as 'Notify me when my counter hits 250,000' or 'Alert me at 16:30 today'. The moment a rule triggers, NEON CHRONOS pops up a clear notification and optionally plays a gentle chime. Rules are saved locally and can be toggled or deleted individually."
    },
    ics_export: {
      de: "Du möchtest deinen nächsten großen Meilenstein (z. B. deine 1. Million Sekunden) oder deine persönlichen Ziele direkt in deinen normalen Smartphone-, Outlook- oder Google-Kalender eintragen? Dieses Modul erstellt auf Knopfdruck eine standardisierte .ics-Kalenderdatei direkt auf deinem Gerät. Einfach herunterladen, doppelklicken – und dein Kalender erinnert dich automatisch am großen Tag!",
      en: "Want to add your next big milestone (like 1 million seconds) or personal goals straight into Apple Calendar, Outlook, or Google Calendar? This module generates a standard .ics calendar file right on your device with one click. Just download and open it to get automatic reminders on the big day!"
    },
    csv_export: {
      de: "Für alle Zahlen- und Tabellen-Fans: Mit dem CSV-Export lädst du deine Zeitkapsel-Einträge, Ziele, Muster-Funde oder Statistiken sauber formatiert als .csv-Tabelle herunter. Die Datei lässt sich direkt in Excel, LibreOffice Calc oder Google Sheets öffnen, um eigene Diagramme zu erstellen oder deine Chronik langfristig zu archivieren.",
      en: "For spreadsheet fans: CSV Export downloads your Time Capsule notes, goals, caught patterns, or visit statistics as a clean .csv table. Open it directly in Excel, LibreOffice Calc, or Google Sheets to build your own charts or archive your data."
    },
    future_sandbox: {
      de: "Was wäre, wenn dein Zähler plötzlich 100-mal schneller laufen würde – oder du sehen möchtest, wie dein Cockpit im Jahr 2050 aussieht? Die Zukunfts-Sandbox ist eine völlig sichere Spielwiese: Du kannst mit einem Schieberegler oder einer Wunschzahl in die Zukunft vorspulen und testen, welche Ränge, Meilensteine und Zahlenwörter dann erscheinen. Dein echter Zähler bleibt dabei zu 100 % unverändert!",
      en: "Ever wondered what your cockpit would look like in the year 2050 or at 10 million seconds? Future Sandbox is a completely safe simulator: slide or enter any future count to preview the ranks, milestones, and spelled-out words you'll reach. Your real counter is never modified!"
    },
    a11y_studio: {
      de: "Das Kontrast- & Seh-Studio hilft dabei, NEON CHRONOS für wirklich jede Person angenehm lesbar zu machen. Hier kannst du mit einem Klick besonders hohen Kontrast aktivieren, Animationen beruhigen, Schriftstärken anheben oder entspannte Farb-Anpassungen ausprobieren. Alle Einstellungen werden gespeichert und wirken sofort auf die gesamte Seite.",
      en: "Accessibility Studio makes NEON CHRONOS comfortable to read for everyone. With one click you can boost contrast, calm down motion and animations, increase readability, or test visual comfort presets. Every setting saves automatically and applies across the whole app."
    },
    purist_layout: {
      de: "Manchmal ist weniger mehr! Mit dem Cockpit-Purist-Schalter kannst du einzelne Bereiche der Hauptseite gezielt ein- oder ausblenden – zum Beispiel die Meilenstein-Leiste, das Muster-Radar oder die einzelnen Zeiteinheiten-Karten. So baust du dir in Sekunden dein ganz persönliches, aufgeräumtes Minimal-Design zusammen und kannst jederzeit alles wieder einschalten.",
      en: "Sometimes less is more! Layout Visibility lets you hide or show individual sections of the main screen – such as the milestone bar, pattern radar, or time-unit cards. Build your own distraction-free minimalist layout in seconds and restore everything anytime."
    },
    mod_profiles: {
      de: "Du nutzt NEON CHRONOS morgens gerne für Produktivität (Pomodoro, Feierabend-Balken), abends aber lieber für Spiele oder ungewöhnliche Kalender? Mit den Favoriten-Profilen speicherst du beliebig viele eigene 5-Tab-Kombinationen unter einem Namen und wechselst mit einem einzigen Klick zwischen deinen persönlichen Layouts hin und her.",
      en: "Do you prefer productivity tools in the morning (Pomodoro, Workday Bar) and games or unusual calendars in the evening? Favorite Profiles lets you save multiple named 5-tab layouts and switch your entire workspace with a single click."
    },
    diagnostics: {
      de: "Ein Blick unter die Motorhaube von NEON CHRONOS – verständlich aufbereitet: Du siehst, wie viele der 200 Module geladen sind, wie viel winzigen Speicherplatz deine Daten im Browser belegen, ob die lokale Speicherung aktiv ist und wie präzise dein Browser-Takt läuft. Ideal zum schnellen Prüfen, dass technisch alles rund läuft.",
      en: "A friendly peek under the hood of NEON CHRONOS: see how many of the 200 modules are active, how tiny your local storage footprint is, whether saving is enabled, and how accurately your browser timer ticks. Great for verifying that everything runs smoothly."
    },
    dec_clock: {
      de: "In der Französischen Revolution wollte man sogar die Uhrzeit auf das Zehnersystem umstellen! Die Dezimalzeit teilt einen ganzen Tag nicht in 24 Stunden, sondern in genau 10 Dezimalstunden zu je 100 Minuten à 100 Sekunden (= 100.000 Dezimalsekunden pro Tag). Eine Dezimalsekunde ist etwa 14 % kürzer als unsere normale Sekunde – hier siehst du beide Uhren live nebeneinander ticken!",
      en: "During the French Revolution, reformers tried to make even clocks metric! Decimal Time divides a full day into 10 decimal hours of 100 minutes of 100 seconds (= 100,000 decimal seconds per day). Each decimal second is about 14% shorter than a standard second – watch both clocks tick side by side!"
    },
    swatch_beats: {
      de: "1998 erfand die Uhrenmarke Swatch die „Internet Time“ – eine weltweite Uhrzeit komplett ohne Zeitzonen! Der Tag wird in 1.000 sogenannte „.beats“ unterteilt (1 Beat dauert exakt 1 Minute und 26,4 Sekunden) und orientiert sich immer an Biel in der Schweiz (UTC+1). Wenn in Berlin @500.beats ist, ist in New York und Tokio genau gleichzeitig @500.beats – hier live auf die Nachkommastelle genau!",
      en: "In 1998 Swatch invented 'Internet Time' – a single global clock with zero time zones! Each day is split into 1,000 '.beats' (1 beat lasts 1 minute and 26.4 seconds) anchored to Biel, Switzerland (UTC+1). When it's @500.beats in Berlin, it's @500.beats in New York and Tokyo at the exact same instant – ticking live here!"
    },
    hex_clock: {
      de: "Die Hexadezimal-Uhr denkt wie ein Computer im 16er-System (Ziffern 0–9 und Buchstaben A–F). Ein Tag besteht hier aus 16 Hex-Stunden (0 bis F), jede Hex-Stunde aus 256 Hex-Minuten und jede Hex-Minute aus 16 Hex-Sekunden. Du siehst live die ungewohnte Computer-Uhrzeit wie „8:A4:C“ ticken und daneben zum Vergleich unsere normale Uhrzeit.",
      en: "The Hexadecimal Clock thinks like a computer in base-16 (digits 0–9 and letters A–F). A full day has 16 hex hours (0 to F), each split into 256 hex minutes of 16 hex seconds. Watch futuristic times like '8:A4:C' tick live right beside regular time."
    },
    stardate: {
      de: "Bekannt aus Star Trek: Die Sternzeit (Stardate) ersetzt Tag und Monat durch eine einzige laufende Dezimalzahl, bei der ein ganzes Erdjahr genau 1.000 Sternzeit-Einheiten entspricht! Hier siehst du die aktuelle Sternzeit live auf mehrere Nachkommastellen ticken und kannst jedes beliebige Wunschdatum (z. B. deinen Geburtstag) in eine echte Sci-Fi-Sternzeit umrechnen.",
      en: "Made famous by Star Trek, Stardates replace months and days with a single flowing decimal number where each Earth year equals 1,000 stardate units! Watch today's stardate tick live to multiple decimal places and convert any date (such as your birthday) into a sci-fi stardate."
    }
  });
})(window.NeonChronos = window.NeonChronos || {});
