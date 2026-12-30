/* ==========================================================================
   NEON CHRONOS – Laienverständliche Modul-Erklärungen Teil 3 (#101–#150, DE/EN)
   ========================================================================== */
(function (NC) {
  "use strict";
  NC.guideData = NC.guideData || {};

  Object.assign(NC.guideData, {
    simon_chrono: {
      de: "Inspiriert vom 80er-Jahre-Kultspiel „Senso / Simon“: Vier große farbige Neon-Felder leuchten nacheinander in einer bestimmten Reihenfolge auf und spielen dabei passende Töne ab. Deine Aufgabe ist es, die Folge genau richtig nachzuklicken! In jeder Runde kommt ein neues Licht hinzu – wie viele Schritte schafft dein Gedächtnis am Stück?",
      en: "Inspired by the classic 'Simon Says' memory game: four glowing neon pads flash in sequence with matching tones. Your goal is to repeat the exact pattern! Each successful round adds one more step – how long a sequence can your memory hold?"
    },
    chronos_market: {
      de: "Eine kleine, völlig risikofreie Börsen-Simulation mit Spielgeld (100 % fiktiv!): Ein leuchtender Kursgraph bewegt sich jede Sekunde live rauf und runter. Du beobachtest den Trend, kaufst günstig Anteile ein und verkaufst sie wieder, wenn der Kurs hochsteht. Dein virtuelles Guthaben und dein Depot werden natürlich lokal gespeichert – perfekt zum risikolosen Ausprobieren!",
      en: "A fun, 100% risk-free virtual stock simulator using play credits! A live neon price chart ticks up and down every second. Watch trends, buy low, sell high, and grow your virtual portfolio – all saved locally with zero real money involved!"
    },
    chess_clock: {
      de: "Eine echte digitale Turnier-Schachuhr für zwei Spieler direkt am Tisch (oder am Tablet)! Stelle die Bedenkzeit pro Spieler (z. B. 5 oder 10 Minuten) und optional ein paar Bonus-Sekunden pro Zug (Inkrement) ein. Spieler 1 zieht und tippt auf seine Uhr – sofort läuft die Zeit von Spieler 2 rückwärts. Auch super für Scrabble, Dame oder andere Brettspiele!",
      en: "A real dual-player tournament chess clock right on your screen or tablet! Choose each player's starting time (e.g. 5 or 10 minutes) plus optional increment seconds per move. Tap after each move to hand the clock to your opponent – great for chess, Scrabble, or any board game!"
    },
    click_constancy: {
      de: "Wie exakt kannst du den exakten 1-Sekunden-Takt (1,000 Hz) mit der Maus oder Leertaste halten? Klicke einfach 10-mal im gleichmäßigen Sekundentakt hintereinander! Das Modul misst den Abstand zwischen all deinen Klicks auf die Millisekunde genau und berechnet deine Takt-Treue in Prozent. Eine erstaunlich knifflige Ruhe- und Konzentrationsübung.",
      en: "How accurately can you tap once every exact second (1.000 Hz)? Tap 10 times in a steady 1-second rhythm! The module measures every interval down to the millisecond and scores your consistency percentage. A surprisingly tricky mindfulness challenge."
    },
    word_chain: {
      de: "Ein schnelles Sprachspiel gegen die 15-Sekunden-Uhr: Das Spiel gibt ein Startwort vor (z. B. „ZEIT“). Du musst innerhalb von 15 Sekunden ein neues Wort eintippen, das mit dem letzten Buchstaben des vorigen Wortes beginnt (z. B. „TAG“ → „GARTEN“ → „NACHT“)! Jedes gültige Wort setzt den 15-Sekunden-Timer zurück und verlängert deine Kette.",
      en: "A fast word game against a 15-second clock! Start with a given word (like 'TIME') and type a new word beginning with its last letter ('EARTH' → 'HOUR' → 'RAIN') before 15 seconds run out. Every valid word resets the timer and extends your streak!"
    },
    slide_puzzle: {
      de: "Das klassische 15er-Schiebepuzzle mit Zahlenkacheln von 1 bis 15 und einem freien Feld – im edlen Neon-Design! Klicke auf eine Kachel neben der Lücke, um sie zu verschieben, und bringe alle 15 Zahlen in die richtige Reihenfolge. Eine eingebaute Stoppuhr zählt deine Züge und Sekunden, damit du deine eigene Bestzeit knacken kannst.",
      en: "The classic 15-tile sliding number puzzle in glowing neon! Click any tile adjacent to the empty space to slide it until numbers 1 through 15 sit in order. A built-in timer and move counter track your personal best."
    },
    sleep_cycles: {
      de: "Ein gesunder menschlicher Schlaf läuft in Zyklen von jeweils rund 90 Minuten ab – wacht man genau am Ende eines Zyklus auf, fühlt man sich deutlich frischer als mitten aus dem Tiefschlaf! Gib einfach ein, wann du morgen aufstehen musst (oder wann du jetzt schlafen gehst), und der Rechner schlägt dir sofort die optimalen Einschlaf- bzw. Weckzeiten für 4, 5 oder 6 Schlafzyklen vor (inkl. 15 Minuten Einschlafzeit).",
      en: "Healthy sleep runs in roughly 90-minute cycles – waking up at the end of a cycle feels far fresher than waking mid-deep-sleep! Enter your wake-up time (or check 'Sleep Now') to see ideal bedtimes or alarm times for 4, 5, or 6 complete cycles (including 15 minutes to fall asleep)."
    },
    kitchen_timers: {
      de: "Ob weichgekochtes Ei (5 Min.), grüner Tee (3 Min.), Nudeln (9 Min.) oder Tiefkühlpizza (14 Min.): Hier kannst du mit einem Klick fertige Küchen-Presets starten oder eigene Kurzzeitwecker anlegen – sogar mehrere parallel! Jeder Timer läuft sichtbar herunter und meldet sich beim Erreichen von 00:00 mit einem freundlichen Gong.",
      en: "Whether boiling an egg (5 min), steeping green tea (3 min), cooking pasta (9 min), or baking pizza (14 min), launch one-click kitchen presets or custom timers – even several at once! Each timer counts down live and rings softly at 00:00."
    },
    value_ticker: {
      de: "Was kostet eigentlich ein Meeting mit 5 Personen – oder wie viel Lohn entsteht gerade Sekunde für Sekunde? Gib einfach einen Stundensatz (oder Stundenlohn) und die Personenanzahl ein und starte den Ticker! Live auf den Cent genau siehst du, wie der Betrag im Sekundentakt anwächst – augenöffnend bei langen Besprechungen und praktisch für Freelancer.",
      en: "How much does a 5-person meeting actually cost – or how much value accrues second by second? Enter an hourly rate and headcount, then start the ticker! Watch the total climb cent by cent every second – eye-opening for long meetings and handy for freelancers."
    },
    habit_chains: {
      de: "Neue gute Gewohnheiten (z. B. „10 Min. spazieren“, „2 Liter Wasser trinken“ oder „Lesen“) bleiben am leichtesten hängen, wenn man sie jeden Tag abhakt und die Kette nicht abreißen lässt! Lege hier deine eigenen Gewohnheiten an und hake sie täglich mit einem Klick ab. Das Modul zählt deine aktuelle Serie (Streak) und zeigt dir deinen Fortschritt auf einen Blick.",
      en: "Good habits (like '10-min walk', 'Drink water', or 'Read 10 pages') stick best when you don't break the chain! Add your own daily habits and check them off with one click each day. The module tracks your current streak and motivates you visually."
    },
    reading_calc: {
      de: "Wie lange brauchst du eigentlich noch für dein aktuelles Buch – oder wie viele Seiten solltest du pro Tag lesen, um es bis zum Urlaub durchzuhaben? Gib einfach die Gesamtseitenzahl, deine aktuelle Seite und dein Lesetempo ein. Sofort rechnet dir das Modul die verbleibende Lesezeit in Stunden, Minuten und Sekunden aus!",
      en: "How long will it take to finish your current book – or how many pages per day do you need? Enter total pages, your current page, and reading pace to immediately calculate your remaining reading time in hours, minutes, and seconds!"
    },
    download_calc: {
      de: "Du lädst eine große Datei, ein Spiel oder ein Backup herunter (z. B. 25 GB) und willst wissen, wie lange deine Internetleitung dafür braucht? Gib einfach Dateigröße (MB/GB) und Geschwindigkeit (Mbit/s) ein – sofort zeigt dir der Rechner die exakte voraussichtliche Dauer und den Vergleich zwischen DSL, Glasfaser und Mobilfunk.",
      en: "Downloading a big game, video, or backup (like 25 GB) and wondering how long it will take? Enter the file size (MB/GB) and internet speed (Mbps) to instantly see the exact transfer duration across connection speeds."
    },
    project_clock: {
      de: "Eine kleine, unkomplizierte Stempeluhr für eigene Projekte, Hobbys oder Bastelstunden! Gib deinem Projekt einen Namen, drücke auf „Einstempeln“ und die Zeit läuft live mit. Beim „Ausstempeln“ wird die Sitzung samt Dauer in deinem Projekt-Protokoll gespeichert und automatisch zusammengerechnet.",
      en: "A clean, fuss-free punch clock for personal projects, hobbies, or freelance tasks! Name your task, hit Clock In to track time live, and hit Clock Out to save the session and keep a running total in your log."
    },
    health_pacer: {
      de: "Wer lange am Computer sitzt, vergisst oft die einfachsten Dinge: mal aufstehen, ein Glas Wasser trinken oder kurz in die Ferne schauen (die 20-20-20-Augenregel: alle 20 Minuten 20 Sekunden lang in die Ferne blicken). Der Gesundheits-Takt läuft still mit kleinen Countdowns mit und erinnert dich freundlich daran, deinen Augen und deinem Rücken kurze Pausen zu gönnen.",
      en: "When working at a screen it's easy to forget simple wellness breaks: stand up, drink water, or rest your eyes (the 20-20-20 rule: every 20 minutes look far away for 20 seconds). Wellness Reminders quietly counts down and nudges you gently to stretch and hydrate."
    },
    jetlag_planner: {
      de: "Du planst eine Fernreise nach Amerika oder Asien? Wähle einfach den Zeitunterschied in Stunden und die Flugrichtung (Osten oder Westen). Der Jetlag-Planer errechnet dir, wie viele Tage dein Körper erfahrungsgemäß zur Umstellung braucht und gibt dir konkrete, leicht umsetzbare Tipps zu Schlafenszeit und Tageslicht vor und nach dem Flug.",
      en: "Planning a long-haul trip across time zones? Select the hour difference and direction of travel (east or west). The planner estimates how many days your body clock needs to adjust and offers practical sleep and sunlight tips."
    },
    day_budget: {
      de: "Jeder Mensch auf der Welt bekommt jeden Morgen exakt dasselbe Zeit-Budget geschenkt: 1.440 Minuten (= 86.400 Sekunden)! Dieses Modul zeigt dir live, wie viele Minuten deines heutigen Tages bereits ausgegeben wurden und wie viele dir noch bis Mitternacht gehören – außerdem kannst du grob aufteilen, wie viel davon für Schlaf, Arbeit und echte Freizeit bleibt.",
      en: "Every morning, everyone on Earth receives the exact same budget: 1,440 minutes (86,400 seconds)! See live how many minutes of today have already been spent and how many remain until midnight, plus visualize how you budget sleep, work, and free time."
    },
    today_history: {
      de: "Der Zeit-Almanach schaut auf den aktuellen Kalendermonat und zeigt dir spannende Meilensteine aus der Geschichte der Zeitmessung, Astronomie und Kalender-Erfindung, die genau in diesem Monat stattfanden – von antiken Entdeckungen bis zur modernen Raumfahrt. Über die Auswahl kannst du auch in alle anderen 11 Monate hineinschnuppern!",
      en: "The Time History Almanac highlights fascinating milestones in timekeeping, astronomy, and calendar history for the current month – from ancient discoveries to modern spaceflight. Browse all 12 months anytime!"
    },
    memento_mori: {
      de: "Ein eindrucksvoller Klassiker aus der Philosophie: Ein ganzes 80-jähriges Menschenleben besteht aus rund 4.160 einzelnen Wochen – dargestellt als kompaktes Raster aus kleinen Kästchen! Gib dein Geburtsjahr ein und sieh auf einen Blick, welche Wochen schon gelebt sind und wie viele kostbare Wochen noch offen vor dir liegen. Ein sanfter Anstoß, jeden Tag bewusst zu genießen.",
      en: "A moving philosophical classic: an 80-year human life spans about 4,160 individual weeks – shown as a compact grid of tiny boxes! Enter your birth year to see at a glance which weeks you've lived and how many precious weeks still lie ahead. A gentle reminder to savor every day."
    },
    century_clock: {
      de: "Wo stehen wir eigentlich genau im 21. Jahrhundert (2001–2100) und im 3. Jahrtausend (2001–3000)? Dieses Modul zeigt dir den exakten Fortschritt unseres Jahrhunderts und unseres Jahrtausends in Prozent auf mehrere Nachkommastellen – live jede Sekunde mit-tickend! Dazu siehst du den Countdown bis zum Jahr 2100.",
      en: "Where exactly are we inside the 21st Century (2001–2100) and the 3rd Millennium (2001–3000)? Watch both progress bars tick live to multiple decimal places every second, alongside the countdown to the year 2100!"
    },
    nature_time: {
      de: "Während auf deinem Zähler Sekunden vergehen, erlebt die Natur um uns herum in derselben Zeit Unglaubliches! Dieses Modul rechnet deinen aktuellen Sekundenzähler live um: Wie oft dein eigenes Herz geschlagen hat, wie viele Flügelschläge ein Kolibri geschafft hat, wie weit eine Riesenschildkröte gekrochen ist und wie viele neue Sterne im Universum geboren wurden.",
      en: "While your counter ticks, nature accomplishes astonishing things in that exact same time! Watch your live count converted into human heartbeats, hummingbird wingbeats, giant tortoise steps, and stars born across the cosmos."
    },
    media_equiv: {
      de: "Wie lang sind eigentlich 100.000 oder 1 Million Sekunden in Alltags-Unterhaltung gerechnet? Dieses Modul übersetzt deinen Zählerstand live in komplette Popsongs (à 3,5 Min.), ganze Spielfilme (à 2 Std.), Serienfolgen, Fußballspiele (90 Min.) und sogar komplette Hörbücher – sofort anschaulich und unterhaltsam!",
      en: "How long are 100,000 or 1 million seconds in everyday entertainment? This module translates your live counter into full pop songs (3.5 min), feature movies (2 hrs), TV episodes, soccer matches (90 min), and audiobooks!"
    },
    holiday_wall: {
      de: "Eine übersichtliche Countdown-Wand für die großen weltweiten Jahres-Highlights: Neujahr, Valentinstag, Frühlingsanfang, Sommersonnenwende, Halloween, Weihnachten und Silvester! Alle Karten ticken gleichzeitig live rückwärts und sortieren sich nach dem nächstgelegenen Ereignis.",
      en: "A crisp countdown wall tracking major global yearly highlights: New Year's, Valentine's Day, Spring Equinox, Summer Solstice, Halloween, Christmas, and New Year's Eve! Every card ticks down live, highlighting what's coming up next."
    },
    time_quotes: {
      de: "Von Albert Einstein über Seneca und Mark Twain bis Michael Ende („Momo“): Hier findest du eine handverlesene Sammlung kluger, witziger und nachdenklicher Zitate rund um die Zeit – auf Deutsch und Englisch. Klicke einfach auf „Nächstes Zitat“ oder lass dich jeden Tag von einem neuen Gedanken inspirieren!",
      en: "From Albert Einstein and Seneca to Mark Twain and Benjamin Franklin: browse a handpicked collection of wise, witty, and inspiring quotes about time in both German and English. Click 'Next Quote' anytime for a spark of perspective!"
    },
    old_time_units: {
      de: "Früher maß man Zeit gar nicht nur in Sekunden und Minuten! Dieses Modul rechnet deinen Zählerstand live in vergessene, kuriose Zeiteinheiten um: mittelalterliche „Momente“ (90 Sekunden), „Viertelstunden“, englische „Fortnights“ (14 Tage), „Jiffys“ aus der Informatik, antike „Lustren“ (5 Jahre) und „Dekaden“.",
      en: "People didn't always measure time in ordinary seconds and minutes! Watch your live counter converted into quirky historic units: medieval 'moments' (90 seconds), British 'fortnights' (14 days), computing 'jiffies', ancient Roman 'lustrums' (5 years), and more."
    },
    gen_calc: {
      de: "Wie viele volle Mondzyklen (Vollmonde) sind seit deinem Zählerstart – oder seit deiner Geburt – vergangen? Und wie viele menschliche Generationen (à 25–30 Jahre) liegen zwischen der Antike und heute? Dieses Modul macht große Zeitabschnitte anhand von Vollmonden, Jahreszeiten und Generationen leicht vorstellbar.",
      en: "How many full moons have risen since your counter started – or since you were born? How many human generations (25–30 years) separate ancient history from today? Explore time measured in moons, seasons, and generations."
    },
    time_paradoxes: {
      de: "Warum vergeht eine Stunde im Wartezimmer gefühlt ewig, aber im Urlaub wie im Flug? Und was steckt hinter dem berühmten Großvater-Paradoxon, dem Zwillings-Paradoxon von Einstein oder Zenons Wettlauf zwischen Achilles und der Schildkröte? Dieses Modul erklärt die berühmtesten Zeit-Paradoxien der Philosophie und Physik leicht verständlich – zum Staunen und Weiterdenken!",
      en: "Why does an hour in a waiting room crawl while a vacation flies by? What is the Grandfather Paradox, Einstein's Twin Paradox, or Zeno's race between Achilles and the tortoise? Read clear, bite-sized explanations of history's coolest time paradoxes!"
    },
    chronos_garden: {
      de: "Dein ruhiges Neon-Gewächshaus! Pflanze aus einer kleinen Auswahl leuchtende digitale Pflanzen (z. B. Mondblume, Kristall-Farn oder Zeit-Bonsai) ein und beobachte, wie sie durch deine real vergehenden Sekunden Stufe für Stufe vom Samen über den Keimling bis zur vollen Blüte heranwachsen. Gießen bringt kleine Extra-Schübe – ganz entspannt ohne Verwelken!",
      en: "Your peaceful neon greenhouse! Plant glowing digital species (like Moonflower, Crystal Fern, or Time Bonsai) and watch them grow stage by stage from seed and sprout to full bloom using your real elapsed seconds. Water them occasionally for gentle boosts – zero stress, nothing ever wilts!"
    },
    time_expeditions: {
      de: "Schicke deine eigene kleine Zeit-Crew auf spannende Kurz-Expeditionen (z. B. 2 Minuten, 10 Minuten oder 1 Stunde) in geheimnisvolle Epochen wie die Eiszeit, das Alte Rom oder den Mars-Orbit! Die Mission läuft in Echtzeit weiter (auch wenn du in andere Tabs wechselst), und nach der Rückkehr warten kleine Fundstücke und Chronos-Sterne auf dich.",
      en: "Send your crew on timed real-time expeditions (2 min, 10 min, or 1 hour) to eras like the Ice Age, Ancient Rome, or Mars Orbit! Missions continue running in the background and return with little artifacts and Chronos Stars."
    },
    digit_bingo: {
      de: "Eine spielerische 5×5-Bingo-Karte voller Zahlen und Ziffern-Endungen! Immer wenn dein echter Sekundenzähler live auf eine passende Endziffer trifft (oder du auf ein passendes Feld klickst), kannst du das Feld markieren. Schaffe eine volle Reihe waagerecht, senkrecht oder diagonal für ein Neon-BINGO!",
      en: "A playful 5×5 bingo card filled with target digit endings! Whenever your real second counter hits a matching ending, mark off the tile. Complete a full row, column, or diagonal to score a Neon BINGO!"
    },
    daily_vault: {
      de: "Jeden Kalendertag wartet hier ein neues kleines Tages-Rätsel mit einem geheimen Zahlencode! Ein verständlicher Hinweis hilft dir auf die Sprünge – gib den richtigen Tages-Code ein, knacke den Tresor und kassiere deine tägliche Belohnung an Chronos-Sternen. Morgen gibt es automatisch ein brandneues Rätsel!",
      en: "Every calendar day unlocks a fresh mini-riddle guarding a secret code! Read the clue, enter today's answer to crack the Daily Vault, and collect your daily Chronos Stars reward. Come back tomorrow for a brand-new puzzle!"
    },
    epoch_stamps: {
      de: "Ein liebevolles digitales Briefmarken-Album für Zeitreisende! Immer wenn du neue Zeitschwellen erreichst, besondere Tageszeiten besuchst oder bestimmte Kalender-Momente erlebst, kannst du passende Epochen-Briefmarken in dein Album einkleben und deine Sammlung nach und nach vervollständigen.",
      en: "A charming digital stamp album for time travelers! Reach new time milestones, visit at different hours, or explore eras to unlock and collect themed Epoch Stamps in your personal album."
    },
    star_constellations: {
      de: "Werde selbst zum Sternbild-Zeichner! Auf einem tiefschwarzen Nachthimmel voller leuchtender Sterne klickst du einfach beliebige Sterne nacheinander an, um sie mit zarten Neon-Linien zu deinem ganz eigenen Sternbild zu verbinden. Gib deinem Sternbild einen Namen und speichere deine Schöpfung lokal im Browser!",
      en: "Become a celestial artist! On a deep night sky canvas, click stars in sequence to connect them with delicate glowing neon lines into your very own constellation. Name your creation and save it locally!"
    },
    time_archaeology: {
      de: "Auf einem kleinen Ausgrabungsfeld liegen verborgene Zeit-Relikte unter digitalen Sandschichten begraben. Alle paar Sekunden lädt sich deine Grabungs-Schaufel wieder auf – klicke auf ein Feld, grabe vorsichtig Schicht für Schicht frei und entdecke antike Sanduhren, Sonnenräder und geheimnisvolle Fragmente für dein Museum!",
      en: "Hidden time artifacts lie buried beneath a glowing dig grid. Every few seconds your excavation tool recharges – click tiles to uncover antique hourglasses, sundial shards, and mysterious relics for your collection!"
    },
    weather_diary: {
      de: "Wie war heute eigentlich das Wetter und deine Stimmung? Mit einem Klick wählst du ein passendes Wetter-Symbol (Sonne, Wolken, Regen, Schnee, Sturm) plus eine kurze Notiz und hältst den Tag in deinem persönlichen Wetter-Tagebuch fest. Im Laufe der Wochen entsteht eine schöne kleine Jahres-Chronik.",
      en: "How was today's weather and mood? Pick a weather icon (sun, clouds, rain, snow, storm) with a short note to log the day in your private Weather Mood Log. Over weeks it builds a cozy seasonal diary."
    },
    title_forge: {
      de: "In der Titel-Schmiede kannst du dir aus freigeschalteten Adjektiven und Titeln deinen ganz eigenen, coolen Ehrentitel zusammenbauen – zum Beispiel „Kosmischer Sekunden-Wächter“ oder „Goldener Kalender-Meister“! Dein geschmiedeter Titel bleibt lokal gespeichert und begleitet dich im Cockpit.",
      en: "In the Custom Title Forge you combine unlocked adjectives and titles to craft your own personalized moniker – like 'Cosmic Time Weaver' or 'Golden Calendar Master'! Your custom title saves locally."
    },
    milestone_plaques: {
      de: "Jeder große erreichte Meilenstein deines Zählers (1.000, 10.000, 100.000, 1 Million Sekunden …) bekommt hier eine eigene edle Neon-Gedenktafel mit exaktem Erreichungs-Datum und persönlicher Widmung. So kannst du jederzeit stolz auf deine größten Meilensteine zurückblicken!",
      en: "Every major milestone your counter conquers (1,000, 10,000, 100,000, 1 million seconds …) earns its own engraved neon plaque displaying its achievement date and custom dedication. A proud trophy wall for your journey!"
    },
    cal_french_rev: {
      de: "Nach der Französischen Revolution (1792) schaffte Frankreich den alten Kalender komplett ab und erfand einen poetischen Naturkalender: 12 gleich lange 30-Tage-Monate mit Wetter-Namen (wie Nebelmonat „Brumaire“ oder Blütenmonat „Floréal“), 10-Tage-Wochen („Dekaden“) und 5 Festtage am Jahresende! Hier siehst du das heutige Revolutionsdatum live zusammen mit der passenden 10-Stunden-Dezimaluhr – und kannst jedes Wunschdatum umrechnen.",
      en: "After the French Revolution (1792), France replaced the old calendar with a poetic nature calendar: 12 equal 30-day months named after seasons and weather (like Fog 'Brumaire' or Flower 'Floréal'), 10-day weeks, and 5 year-end festival days! View today's date live alongside the matching 10-hour decimal clock and convert any date."
    },
    cal_13month: {
      de: "Stell dir vor, jeder einzelne Monat hätte exakt 28 Tage (genau 4 Wochen), und der 1. jedes Monats wäre IMMER ein Sonntag! Genau das macht der berühmte 13-Monats-Kalender (International Fixed Calendar): Er fügt zwischen Juni und Juli einen 13. Monat namens „Sol“ ein – und der 365. Tag am Ende ist der wochenfreie „Jahrestag“. Hier siehst du das heutige 13-Monats-Datum samt Live-Uhr und Countdown bis zum Jahrestag!",
      en: "Imagine if every single month had exactly 28 days (4 crisp weeks) and the 1st was ALWAYS a Sunday! That's the famous 13-Month Fixed Calendar: it inserts a 13th month named 'Sol' between June and July, with Day 365 as an off-week 'Year Day'. Watch today's date, live clock, and Year Day countdown!"
    },
    cal_mars_darian: {
      de: "Wie sähe ein Kalender für künftige Mars-Astronauten aus? Ein Marsjahr dauert fast doppelt so lang wie ein Erdjahr (668 Marstage bzw. „Sols“), und ein Marstag ist 39 Minuten länger als bei uns (24 Std. 39 Min. 35 Sek.)! Der Darian-Kalender teilt das Marsjahr in 24 Monate (mit Sternbild-Namen) – und du siehst hier sogar die echte, etwas langsamer tickende Mars-Weltzeit (MTC) live!",
      en: "What calendar would future Mars astronauts use? A Martian year lasts nearly twice an Earth year (668 Martian days, called 'Sols'), and each Sol is 39 minutes longer than our day (24h 39m 35s)! The Darian calendar divides Mars's year into 24 months – and here you can watch live Mars Coordinated Time (MTC) ticking!"
    },
    cal_holocene: {
      de: "Der Holozän-Kalender (HE = Human Era) hat eine genial einfache Idee: Man addiert einfach genau 10.000 Jahre zu unserer heutigen Jahreszahl – aus 2026 wird also das Jahr 12.026 HE! Dadurch beginnt unsere Zeitrechnung ungefähr mit den ersten menschlichen Städten und der Landwirtschaft, und die gesamte Menschheitsgeschichte liegt übersichtlich im Plus (ohne „vor Christus“). Hier ticken sogar die gesamten ~379 Milliarden Sekunden seit dem Jahr 1 HE live mit!",
      en: "The Holocene Calendar (Human Era) uses one brilliant trick: simply add 10,000 years to our current year – turning 2026 into 12,026 HE! That places Year 1 near the dawn of human agriculture and towns so all of human civilization sits on one positive timeline. Watch the ~379 billion seconds since 1 HE tick live!"
    },
    cal_roman_auc: {
      de: "Die alten Römer zählten ihre Jahre „ab urbe condita“ (AUC) – also ab der legendären Gründung Roms im Jahr 753 v. Chr. (damit ist 2026 bereits das Jahr 2779 AUC)! Statt einfach durchzunummerieren, rechneten sie rückwärts bis zu den drei Monatstagen Kalenden, Nonen und Iden (wie den berühmten „Iden des März“). Rechts tickt dazu live die antike römische Tagesstunde (Hora I–XII) bzw. Nachtwache (Vigilia I–IV)!",
      en: "Ancient Romans counted years 'Ab Urbe Condita' (AUC) – from the legendary founding of Rome in 753 BC (making 2026 the year 2779 AUC)! Instead of numbering days forward, they counted backward toward three markers: Kalends, Nones, and Ides (like the famous Ides of March). Watch today's Roman date plus live Roman Hora / Vigilia hours!"
    },
    cal_discordian: {
      de: "Der herrlich schräge, satirische Diskordianische Kalender (entstanden in den 1960ern) teilt das Jahr in 5 witzige Jahreszeiten zu je 73 Tagen – Chaos, Discord, Confusion, Bureaucracy und The Aftermath – mit einer 5-Tage-Woche (Sweetmorn bis Setting Orange)! Schalttage heißen hier „St. Tib's Day“ und stehen außerhalb der Woche. Mit Live-Uhr und Sekunden-Countdown zur nächsten verrückten Saison!",
      en: "The delightfully quirky satirical Discordian Calendar (1960s) splits the year into 5 seasons of 73 days each – Chaos, Discord, Confusion, Bureaucracy, and The Aftermath – with a 5-day week! Leap days are called 'St. Tib's Day' outside the week. Complete with a live clock and next-season countdown!"
    },
    cal_japanese_era: {
      de: "In Japan wird neben dem westlichen Jahr offiziell nach der Regierungszeit des jeweiligen Kaisers gezählt – seit Mai 2019 lebt Japan in der Ära „Reiwa“ (令和, „schöne Harmonie“), sodass 2026 das Jahr „Reiwa 8“ ist! Zusätzlich siehst du hier live die aktuelle Uhrzeit in Tokio (JST) sowie die traditionelle japanische „Wadokei“-Doppelstunde aus der Samurai-Zeit.",
      en: "Alongside the Western year, Japan officially counts years by the reigning Emperor's era – since May 2019 it's the 'Reiwa' era (令和, 'beautiful harmony'), making 2026 'Reiwa 8'! You also see live Tokyo time (JST) plus the traditional Samurai-era Wadokei 2-hour period."
    },
    cal_hebrew: {
      de: "Der traditionelle Hebräische Kalender ist ein faszinierender Mond-Sonnen-Kalender, der die Jahre seit dem traditionellen Schöpfungsdatum (3761 v. Chr.) zählt – heute befinden wir uns bereits im Jahr 5786/5787! Besonders spannend an der Uhrzeit: Ein neuer Tag beginnt schon bei Sonnenuntergang, und die Stunde wird traditionell in genau 1.080 winzige „Chalakim“ (Teile à 3⅓ Sekunden) geteilt – hier live tickend!",
      en: "The Hebrew Calendar is an ancient lunisolar calendar counting years since the traditional creation epoch (3761 BC) – putting us in the 5780s! Remarkably, each day begins at sunset, and hours are traditionally divided into 1,080 'Chalakim' (parts of 3⅓ seconds each) – ticking live right here!"
    },
    cal_islamic: {
      de: "Der Islamische Kalender (Hijri) ist ein reiner Mondkalender aus 12 Mondmonaten, der im Jahr 622 n. Chr. beginnt. Weil 12 Mondmonate nur 354 Tage dauern (11 Tage kürzer als unser Sonnenjahr), wandern Monate wie der Ramadan jedes Jahr langsam durch alle Jahreszeiten! Hier siehst du das heutige Hijri-Datum samt Live-Uhr und Countdown zum abendlichen Tageswechsel (Maghrib).",
      en: "The Islamic (Hijri) Calendar is a pure lunar calendar of 12 moon months beginning in 622 AD. Because 12 lunar months total only 354 days (11 days shorter than a solar year), months like Ramadan gradually drift through every season! View today's Hijri date, live clock, and sunset day-change countdown."
    },
    cal_chinese: {
      de: "Der traditionelle Chinesische Kalender verbindet Mondmonate mit dem berühmten 12-Jahre-Tierkreis (Drache, Schlange, Pferd …) und den 5 Elementen (Holz, Feuer, Erde, Metall, Wasser) zu einem 60-Jahre-Zyklus! Als passende Live-Uhr siehst du hier die 12 traditionellen chinesischen Doppelstunden („Shíchen“ – jede benannt nach einem Tier) sowie die historische Tageseinteilung in 100 „Ke“!",
      en: "The traditional Chinese Calendar blends lunar months with the famous 12-animal zodiac (Dragon, Snake, Horse …) and 5 elements (Wood, Fire, Earth, Metal, Water) in a 60-year cycle! Watch the live 12 traditional double-hours ('Shíchen', each tied to an animal) and the historic 100-'Ke' day clock!"
    },
    cal_celtic_wheel: {
      de: "Das Keltische Jahresrad teilt das Sonnenjahr in genau 8 gleichmäßige Abschnitte rund um die Sonnenwenden, Tagundnachtgleichen und die alten keltischen Feuerfeste (wie Imbolc, Beltane, Lughnasadh und Samhain). Ein leuchtendes Neon-Rad zeigt dir live den exakten Sonnenwinkel (0° bis 360°) sowie den sekundengenauen Countdown bis zum nächsten Jahreskreisfest!",
      en: "The Celtic Wheel of the Year divides Earth's orbit into 8 evenly spaced seasonal festivals – the solstices, equinoxes, and four traditional fire festivals (Imbolc, Beltane, Lughnasadh, and Samhain). A glowing wheel tracks the exact solar angle (0°–360°) and counts down every second to the next festival!"
    },
    cal_iso_week: {
      de: "Besonders in Europa und der Geschäftswelt unverzichtbar: Das ISO-8601-Wochendatum schreibt einen Tag nicht als Monat/Tag, sondern exakt nach Kalenderwoche und Wochentag – zum Beispiel „2026-W53-2“ (Dienstag in Kalenderwoche 53)! Dazu zeigt das Modul live den vollen internationalen Zeitstempel, den laufenden Tag des Jahres (1–366) und das aktuelle Quartal.",
      en: "Essential across Europe and international business: ISO-8601 Week Dates identify every day by year, week number, and weekday – like '2026-W53-2' (Tuesday of Week 53)! View the complete live ISO timestamp, ordinal day of the year (1–366), and current quarter."
    },
    cal_fibonacci_clock: {
      de: "Eine weltberühmte Design-Uhr für Rätselfreunde! Fünf farbige Quadrate haben die Größen der Fibonacci-Zahlen 1, 1, 2, 3 und 5. Um die Uhrzeit abzulesen, zählst du einfach zusammen: Rot + Blau ergeben die Stunde, Grün + Blau (mal 5) ergeben die Minuten! Darunter hilft dir die live tickende Digitalanzeige beim Entschlüsseln, bis du sie blind lesen kannst.",
      en: "A famous geek-chic puzzle clock! Five glowing squares match the Fibonacci sizes 1, 1, 2, 3, and 5. To read the time, add Red + Blue squares for the hour, and (Green + Blue) × 5 for the minutes! A live digital readout underneath helps you practice until you can read it at a glance."
    },
    cal_weekday_oracle: {
      de: "An welchem Wochentag wurdest du eigentlich geboren – oder auf welchen Wochentag fällt Weihnachten im Jahr 2050? Gib einfach irgendein Datum der Vergangenheit oder Zukunft ein! Das Orakel verrät dir sofort den exakten Wochentag, zeigt live die auf die Sekunde genau vergangenen (oder noch verbleibenden) Sekunden seit bzw. bis zu diesem Datum und listet die nächsten Jahre auf, in denen dieses Datum auf ein Wochenende fällt.",
      en: "What day of the week were you born on – or what weekday will Christmas land on in 2050? Pick any past or future date! The oracle immediately reveals the exact weekday, ticks live with the exact seconds elapsed or remaining, and lists the next years when that date falls on a weekend."
    }
  });
})(window.NeonChronos = window.NeonChronos || {});
