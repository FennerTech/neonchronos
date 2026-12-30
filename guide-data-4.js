/* ==========================================================================
   NEON CHRONOS – Laienverständliche Modul-Erklärungen Teil 4 (#151–#200, DE/EN)
   ========================================================================== */
(function (NC) {
  "use strict";
  NC.guideData = NC.guideData || {};

  Object.assign(NC.guideData, {
    cal_julian_old: {
      de: "Im Jahr 45 v. Chr. führte Julius Cäsar den Julianischen Kalender ein – der war über 1.600 Jahre lang in Europa Standard! Weil er aber alle 4 Jahre ausnahmslos ein Schaltjahr hatte, blieb er im Laufe der Jahrhunderte langsam hinter den Jahreszeiten zurück und hinkt unserem heutigen Kalender inzwischen genau 13 Tage hinterher (deshalb feiern manche orthodoxe Kirchen Weihnachten am 7. Januar). Hier siehst du das heutige Julianische Datum live samt Umrechner und Julianischer Tageszahl.",
      en: "Introduced by Julius Caesar in 45 BC, the Julian Calendar ruled Europe for over 1,600 years! Because it added a leap day every 4 years with no exceptions, it slowly drifted and now sits exactly 13 days behind our modern Gregorian calendar. View today's Julian date live alongside a date converter and Julian Day clock."
    },
    cal_egyptian: {
      de: "Die alten Ägypter nutzten ein super-ordentliches 365-Tage-Jahr: genau 3 Jahreszeiten rund um den Nil (Überschwemmung „Achet“, Aussaat „Peret“, Ernte „Schemu“) mit je 4 Monaten à 30 Tagen plus 5 Götter-Festtage („Epagomenen“) am Ende! Weil es keine Schalttage gab, wanderte der Kalender langsam durchs Sonnenjahr. Rechts tickt dazu live die antike ägyptische Klepsydra-Wasseruhr mit 12 Tages- und 12 Nachtstunden.",
      en: "Ancient Egyptians used a remarkably tidy 365-day calendar: 3 Nile seasons (Flood 'Akhet', Planting 'Peret', Harvest 'Shemu') of 4×30-day months plus 5 festival days ('Epagomenae')! Because it had no leap days, it slowly wandered through the seasons. On the right ticks a live ancient 12-day / 12-night water clock (Clepsydra)."
    },
    cal_attic: {
      de: "Im antiken Athen richtete sich der Kalender nach den Mondphasen und den 4-Jahres-Zyklen der Olympischen Spiele – den sogenannten „Olympiaden“, beginnend bei den allerersten Spielen 776 v. Chr.! Du siehst hier live die aktuelle Olympiaden-Nummer (in römischen Ziffern), den passenden antiken Monatsnamen (wie Hekatombaion oder Poseideon), den aktuellen Mondtag und die Echtzeit in Athen.",
      en: "Ancient Athens tracked time by lunar months and 4-year Olympic cycles called 'Olympiads', counting from the very first Games in 776 BC! See today's Olympiad number, the Attic lunar month name (such as Hekatombaion or Poseideon), current lunar day, and live Athens time."
    },
    cal_babylonian: {
      de: "Wusstest du, dass wir unsere 60 Minuten und 60 Sekunden den alten Babyloniern vor über 4.000 Jahren verdanken? Sie rechneten konsequent im 60er-System! Dieses Modul zeigt dir neben dem babylonischen Mondmonat (Nisanu bis Addaru) eine echte live tickende Basis-60-Tagesuhr in antiken Einheiten: 12 „Beru“ (Doppelstunden), 30 „Ush“ (je 4 Minuten) und 60 „Gar“ (je 4 Sekunden).",
      en: "Did you know we owe our 60 minutes and 60 seconds to the ancient Babylonians over 4,000 years ago? They counted everything in base 60! Alongside the Babylonian lunar month (Nisanu to Addaru), watch a real base-60 day clock ticking live in ancient units: 12 'Beru' (2 hours), 30 'Ush' (4 min), and 60 'Gar' (4 sec)."
    },
    cal_aztec: {
      de: "Die Azteken in Mexiko verzahnten genialerweise zwei Kalender wie Zahnräder: einen heiligen 260-Tage-Kalender („Tonalpohualli“ aus 13 Zahlen × 20 Symbolen wie Jaguar, Adler oder Wind) und ein 365-Tage-Sonnenjahr („Xiuhpohualli“). Erst nach genau 52 Jahren trafen beide wieder exakt gleich aufeinander! Hier siehst du beide aztekischen Daten live zusammen mit der Ortszeit von Mexiko-Stadt.",
      en: "The Aztecs of Mexico interlocked two calendars like gears: a sacred 260-day count ('Tonalpohualli' of 13 numbers × 20 signs like Jaguar, Eagle, or Wind) and a 365-day solar year ('Xiuhpohualli'). Only once every 52 years did both align again! View both Aztec dates live alongside Mexico City time."
    },
    cal_byzantine: {
      de: "Über tausend Jahre lang galt im Oströmischen (Byzantinischen) Reich – und bis ins Jahr 1700 auch in Russland – die „Byzantinische Weltära“ (Etos Kosmou). Sie zählte ab dem berechneten Schöpfungsjahr 5509 v. Chr., sodass wir heute bereits im Jahr 7534/7535 leben! Da das byzantinische Neujahr immer am 1. September stattfand, tickt rechts live der sekundengenaue Countdown bis zum nächsten 1. September.",
      en: "For over a thousand years, the Byzantine Empire (and Russia until 1700) used the Byzantine World Era ('Etos Kosmou'), counting from 5509 BC – putting today in the 7530s! Since Byzantine New Year fell on September 1st, a live countdown ticks down every second until the next September 1st."
    },
    cal_icelandic: {
      de: "Im alten Island und bei den Nordmännern brauchte man keine vier Jahreszeiten – der historische „Misseristal“-Kalender kennt einfach nur zwei: Sommer („Sumar“) und Winter („Vetur“), jeweils aufgeteilt in 6 urige nordische Monate wie Þorri, Góa oder Harpa! Dazu tickt live die Uhr von Reykjavík samt Sekunden-Countdown bis zum nächsten großen Jahreszeitenwechsel.",
      en: "Old Norse and Icelandic tradition kept things crisp: the 'Misseristal' calendar has only two seasons – Summer ('Sumar') and Winter ('Vetur') – split into 6 evocative Norse months like Þorri, Góa, and Harpa! Watch Reykjavik's live clock and the countdown to the next season shift."
    },
    cal_soviet_rev: {
      de: "Ein verrücktes historisches Experiment aus den Jahren 1929 bis 1940: Um Fabriken ohne Wochenende durchlaufen zu lassen, führte die Sowjetunion eine 5-Tage-Farbschichtwoche („Nepreryvka“) ein! Jeder Bürger bekam eine Farbe (Gelb, Rosa, Rot, Violett oder Grün) – 4 Tage arbeiten, am eigenen Farbtag frei. Hier siehst du live, welche Farbe heute frei hätte, plus die spätere 6-Tage-Woche und die Moskauer Uhrzeit.",
      en: "A wild historical experiment from 1929 to 1940: to keep factories running non-stop, the Soviet Union invented a 5-day color-shift week ('Nepreryvka')! Every worker got a color (Yellow, Pink, Red, Purple, or Green) – work 4 days, rest on your color day. See today's color shift live plus Moscow time!"
    },
    cal_swedish_1712: {
      de: "Gab es jemals einen 30. Februar? Ja – genau einmal in der Weltgeschichte, und zwar 1712 in Schweden! Schweden wollte schrittweise vom Julianischen zum Gregorianischen Kalender wechseln, indem man 40 Jahre lang alle Schalttage wegließ – vergaß das aber mitten im Krieg zweimal und hängte 1712 aus Verzweiflung einfach einen doppelten Schalttag (den 30. Februar!) an. Hier ticken live die Sekunden seit diesem legendären Kuriosum!",
      en: "Did February 30 ever actually exist? Yes – once in history, in Sweden in 1712! Sweden tried switching calendars gradually by skipping leap days for 40 years, forgot twice during a war, and gave up by inserting a double leap day – February 30, 1712 – to return to the Julian calendar! Watch the live seconds elapsed since that legendary day."
    },
    cal_inca: {
      de: "Die Inka in den peruanischen Anden beobachteten die Sonne mit heiligen Steinsäulen namens „Intihuatana“ („Ort, an dem die Sonne angebunden wird“). Ihre 12 Monate richteten sich ganz nach Aussaat, Maisernte und dem großen Sonnenfest „Inti Raymi“ im Juni (dem Winter der Südhalbkugel!). Rechts siehst du live die aktuelle Zeit in der alten Inka-Hauptstadt Cusco sowie den aktuellen Sonnenbogen am Anden-Himmel.",
      en: "The Inca of Peru tracked the sun with sacred carved stone pillars called 'Intihuatana' ('Hitching Post of the Sun'). Their 12 months followed Andean farming and the grand 'Inti Raymi' Sun Festival in June! Watch live Cusco time and the real-time Andean solar arc."
    },
    cal_persian: {
      de: "Der Persische Sonnenkalender (Jalali) ist der offizielle Kalender im Iran und in Afghanistan – und astronomisch sogar noch etwas genauer als unser Gregorianischer Kalender! Das persische Neujahr („Nowruz“) beginnt nicht an einem willkürlichen Wintertag, sondern exakt im astronomischen Moment der Frühlings-Tagundnachtgleiche um den 20. März. Hier siehst du das heutige Jalali-Datum, die Teheran-Live-Uhr (UTC+3:30) und den Countdown bis Nowruz.",
      en: "The Persian Solar Hijri (Jalali) calendar is used in Iran and Afghanistan – and is astronomically even more accurate than the Gregorian calendar! Its New Year ('Nowruz') begins at the exact vernal equinox around March 20. View today's Persian date, live Tehran time (UTC+3:30), and the Nowruz countdown."
    },
    cal_ethiopian: {
      de: "In Äthiopien ticken Kalender UND Uhren völlig anders als bei uns! Der Kalender hat 13 Monate (12×30 Tage + 5–6 Tage „Pagume“) und liegt rund 7 bis 8 Jahre hinter unserer Jahreszahl (2026 ist dort erst 2018/2019!). Noch verblüffender ist die echte äthiopische Uhr rechts: Weil der Tag bei Sonnenaufgang um 06:00 Uhr beginnt, ist unsere 07:00 Uhr morgens in Addis Abeba „1:00 Uhr Tageszeit“ – hier live im Vergleich!",
      en: "In Ethiopia, both the calendar AND the clock work differently! Its 13-month calendar (12×30 days + 'Pagume') sits 7 to 8 years behind ours. Even cooler is the authentic Ethiopian clock on the right: because the day begins at 06:00 sunrise, international 07:00 AM is 1:00 Ethiopian daytime – watch both live!"
    },
    cal_coptic: {
      de: "Der Koptische Kalender der ägyptischen Christen ist der direkte lebende Nachfahre des altägyptischen Pharaonen-Kalenders – mit 12 Monaten à 30 Tagen plus dem kurzen 13. Monat „Nasie“! Seine Jahreszählung beginnt im Jahr 284 n. Chr. („Ära der Märtyrer“, A.M.). Du siehst hier das heutige koptische Datum, die Kairo-Live-Uhr und den Countdown bis zum koptischen Neujahr (Nayrouz am 11. September).",
      en: "The Coptic Calendar is the living descendant of the Ancient Egyptian calendar – 12 months of 30 days plus the short 13th month 'Nasie'! Years count from 284 AD (Era of Martyrs, A.M.). View today's Coptic date, live Cairo time, and the countdown to Nayrouz New Year (Sept 11)."
    },
    cal_indian_saka: {
      de: "Indien besitzt seit 1957 einen eigenen nationalen Sonnenkalender (die „Saka-Ära“, etwa 78 Jahre hinter unserer Jahreszahl), der rund um den Frühlingsanfang mit dem Monat „Chaitra“ startet. Als faszinierende Live-Uhr tickt rechts nicht nur die indische Ortszeit (IST, UTC+5:30), sondern auch die uralte vedische Tagesuhr: Sie teilt den Tag seit Sonnenaufgang in 60 „Ghatikas“ (je 24 Min.) à 60 „Palas“ (je 24 Sek.)!",
      en: "India's official National Calendar (the Saka Era, ~78 years behind Gregorian) starts around the spring equinox with the month of Chaitra. On the right ticks both Indian Standard Time (UTC+5:30) and the ancient Vedic clock, dividing the day since dawn into 60 'Ghatikas' (24 min) × 60 'Palas' (24 sec)!"
    },
    cal_vikram_samvat: {
      de: "Im Himalaya-Staat Nepal lebt man im offiziellen „Bikram-Sambat“-Kalender bereits rund 57 Jahre in der Zukunft (2026 entspricht dort dem Jahr 2082/2083 BS)! Das Neujahrsfest fällt immer in die Mitte des April (1. Baisakh). Ein zweites Welt-Kuriosum siehst du rechts an der Live-Uhr von Kathmandu: Nepal nutzt als fast einziges Land der Erde eine Dreiviertelstunden-Zeitzone (UTC+5:45)!",
      en: "In Nepal's official 'Bikram Sambat' calendar, people already live about 57 years ahead of the West (2026 is 2082/2083 BS!), with New Year falling around mid-April. On the right ticks another global curiosity: Kathmandu's rare quarter-hour time zone (UTC+5:45)!"
    },
    cal_thai_buddhist: {
      de: "In Thailand zählt man die Jahre ab der Buddhistischen Ära (+543 Jahre) – im Jahr 2026 steht dort also bereits „2569 BE“ auf allen Dokumenten und Quittungen! Außerdem zeigt dir dieses Modul neben der Live-Uhr aus Bangkok das charmante traditionelle thailändische 6-Stunden-Uhrsystem, das den Tag in vier 6-Stunden-Blöcke (Ti, Mong Chao, Bai und Thum) statt AM/PM einteilt.",
      en: "Thailand counts years in the Buddhist Era (+543 years) – so 2026 is already '2569 BE' on official documents! Alongside live Bangkok time (ICT), this module shows Thailand's traditional 6-hour spoken clock system dividing the day into four 6-hour quarters (Ti, Mong Chao, Bai, Thum)."
    },
    cal_taiwan_minguo: {
      de: "In Taiwan zählt der offizielle „Minguo“-Kalender die Jahre seit der Gründung der Republik China im Jahr 1912 – für 2026 zieht man einfach 1911 ab und erhält „Minguo 115“! Hier siehst du das heutige Minguo-Datum, die Live-Uhrzeit in Taipeh (UTC+8), die live vergangenen Sekunden seit Minguo 1 sowie einen praktischen Jahres-Umrechner.",
      en: "Taiwan's official 'Minguo' calendar counts years since 1912 – simply subtract 1911 from the Western year (making 2026 'Minguo 115')! View today's Minguo date, live Taipei time (UTC+8), elapsed seconds since Year 1, and a quick year converter."
    },
    cal_bahai: {
      de: "Der Bahá'í-Kalender („Badíʿ“) begeistert Mathe- und Symmetrie-Fans weltweit: Das Jahr besteht aus genau 19 Monaten zu je 19 Tagen (= 361 Tage), benannt nach schönen Eigenschaften wie Licht, Schönheit, Gnade oder Wissen – plus 4 bis 5 fröhliche Gastfreundschafts-Schalttage („Ayyám-i-Há“) vor dem letzten Monat! Da jeder Tag bei Sonnenuntergang wechselt, tickt rechts der Live-Countdown bis zum nächsten Sonnenuntergang.",
      en: "Symmetry fans love the Bahá'í ('Badíʿ') Calendar: exactly 19 months of 19 days (= 361 days), named after virtues like Light, Beauty, Mercy, and Knowledge – plus 4–5 joyful intercalary days ('Ayyám-i-Há')! Since each new day begins at sunset, watch the live countdown to sunset on the right."
    },
    cal_armenian: {
      de: "Der klassische Armenische Kalender beginnt im Jahr 552 n. Chr. und kommt – ganz ähnlich wie der altägyptische Kalender – komplett ohne Schalttage aus: 12 Monate à 30 Tage (mit poetischen Namen wie Nawasard, Areg und Hrotits) plus 5 Zusatztage („Aveleac“). Hier siehst du live das heutige armenische Datum, den Jahresfortschritt und die aktuelle Uhrzeit in der Hauptstadt Jerewan (UTC+4).",
      en: "The traditional Armenian Calendar begins in 552 AD and – like Ancient Egypt's – runs purely on 365 days without leap days: 12 months of 30 days (Nawasard through Hrotits) plus 5 'Aveleac' days. View today's Armenian date, year progress, and live Yerevan time (UTC+4)."
    },
    cal_korean_dangi: {
      de: "Bis 1961 nutzte Südkorea offiziell die „Dangi“-Zeitrechnung, die ab der mythischen Reichsgründung durch Dangun im Jahr 2333 v. Chr. zählt – damit leben wir heute bereits im Jahr 4359 Dangi! Neben dem Dangi-Datum siehst du live die aktuelle Uhrzeit in Seoul (UTC+9) samt der traditionellen koreanischen 12-Tier-Doppelstunde („Sijin“).",
      en: "Until 1961 South Korea officially used the 'Dangi' calendar counting from the legendary 2333 BC founding by Dangun – placing us in 4359 Dangi! View today's Dangi date alongside live Seoul time (KST) and the traditional 12-animal Korean double-hour ('Sijin')."
    },
    cal_world_achelis: {
      de: "In den 1950er Jahren stand der „Weltkalender“ von Elisabeth Achelis sogar bei der UNO kurz vor der Einführung! Seine geniale Idee: Alle 4 Quartale des Jahres sind 100 % identisch (31 + 30 + 30 Tage = 91 Tage = 13 Wochen), jedes Jahr beginnt am Sonntag, 1. Januar – und der 365. Tag heißt „Worldsday“ (ein weltweiter Feiertag außerhalb der Woche!). Hier siehst du das ewige Weltkalender-Datum live samt Countdown bis zum Worldsday.",
      en: "Elisabeth Achelis's 'World Calendar' nearly won UN adoption in the 1950s! All 4 quarters are identical (31 + 30 + 30 days = 91 days = 13 weeks), every year starts on Sunday Jan 1, and Day 365 is an off-week global holiday called 'Worldsday'! View today's perpetual date and live Worldsday countdown."
    },
    cal_hanke_henry: {
      de: "Zwei Professoren der Johns-Hopkins-Universität entwickelten diesen modernen Reform-Kalender mit zwei radikalen Ideen: Erstens fällt jedes Datum (wie dein Geburtstag oder Weihnachten) jedes Jahr auf exakt denselben Wochentag (dank 30-30-31-Quartalen und einer ganzen „Xtra“-Schaltwoche alle 5–6 Jahre). Zweitens werden alle Zeitzonen abgeschafft – die ganze Welt nutzt dieselbe UTC-Uhr, die du rechts live ticken siehst!",
      en: "Two Johns Hopkins professors created this bold reform calendar with two twists: first, every date falls on the exact same weekday every single year (via 30-30-31 quarters and an 'Xtra' leap week every 5–6 years). Second, it abolishes all time zones – everyone on Earth shares one global UTC clock, ticking live on the right!"
    },
    cal_symmetry454: {
      de: "Beim Symmetry454-Kalender des Forschers Irv Bromberg gibt es keine angebrochenen Wochen mehr: Jeder Monat besteht aus exakt 4 oder 5 vollen Wochen (28 – 35 – 28 Tage pro Quartal) und beginnt IMMER an einem Montag! So passt jede Woche sauber in genau einen Monat. Hier siehst du das heutige Symmetry454-Datum samt Live-Uhr und Wochen-Fortschrittsbalken.",
      en: "In Irv Bromberg's Symmetry454 Calendar, no week is ever split across two months: every month has exactly 4 or 5 whole weeks (28–35–28 days per quarter) and ALWAYS starts on Monday! Watch today's Symmetry454 date alongside a live clock and week progress bar."
    },
    cal_pax: {
      de: "Der Pax-Kalender (entworfen 1930 als Friedens-Kalender) löst das Schalttag-Problem auf besondere Weise: Es gibt 13 perfekte 28-Tage-Monate (mit einem zusätzlichen 12. Monat namens „Columbus“), und statt einzelner Schalttage wird alle 5–6 Jahre eine volle 7-Tage-Woche namens „Pax“ eingeschoben – so reißt die heilige 7-Tage-Woche niemals ab! Mit Live-Uhr und Jahresfortschritt.",
      en: "Designed in 1930 as a peace calendar, the Pax Calendar features 13 crisp 28-day months (including a 12th month named 'Columbus') and adds a full 7-day 'Pax' leap week every 5–6 years so the 7-day week cycle never breaks! Watch today's Pax date and live clock."
    },
    cal_positivist: {
      de: "Der Philosoph Auguste Comte wollte 1849 die großen Denker und Künstler der Menschheit ehren: Seine 13 gleich langen 28-Tage-Monate heißen nicht Januar oder Februar, sondern Moses, Homer, Aristoteles, Archimedes, Cäsar, Paulus, Karl der Große, Dante, Gutenberg, Shakespeare, Descartes, Friedrich II. und Bichat! Hier siehst du live, in welchem Denker-Monat wir gerade stehen, welches Epochen-Thema dazugehört und die aktuelle Uhrzeit.",
      en: "In 1849 philosopher Auguste Comte designed a 13-month calendar honoring humanity's greatest pioneers: months are named Moses, Homer, Aristotle, Archimedes, Caesar, St. Paul, Charlemagne, Dante, Gutenberg, Shakespeare, Descartes, Frederick, and Bichat! See today's thinker month, epoch theme, and live clock."
    },
    cal_tranquility: {
      de: "Was wäre, wenn unsere moderne Zeitrechnung exakt im Moment des größten Menschheitsabenteuers begänne – der Apollo-11-Mondlandung am 20. Juli 1969 um 20:17:40 Uhr UTC? Genau das macht der Tranquility-Kalender (benannt nach dem Landeplatz „Tranquility Base“): 13 Monate nach großen Wissenschaftlern (von Archimedes bis Einstein und Mendel) – und rechts ticken live die Sekunden seit dem ersten Schritt auf dem Mond!",
      en: "What if modern time began at humanity's greatest leap – the Apollo 11 Moon Landing on July 20, 1969 at 20:17:40 UTC? The Tranquility Calendar uses 13 scientist-named months (Archimedes through Einstein and Mendel) – and on the right ticks the live count of seconds since Tranquility Base!"
    },
    cal_metric_decades: {
      de: "Dieser super-klare metrische Kalender verzichtet komplett auf unterschiedlich lange Monate und 7-Tage-Wochen: Das Jahr besteht schlicht aus 36 Zehntage-Blöcken („Dekaden“ = 360 Tage) plus 5 bis 6 Epilog-Tagen am Ende! Passend dazu tickt rechts eine hochpräzise Prozent-Uhr, die dir den aktuellen Tag auf 0,001 % (und in tausendstel „Millidays“) genau anzeigt.",
      en: "This ultra-clean metric calendar replaces irregular months with 36 crisp 10-day blocks ('Decades' = 360 days) plus 5–6 year-end epilogue days! On the right ticks a precision decimal-day percentage clock down to 0.001% (and thousandths called 'millidays')."
    },
    cal_solstice: {
      de: "Warum beginnt unser normales Jahr eigentlich willkürlich 10 Tage nach dem kürzesten Tag des Jahres? Der astronomische Sonnenwend-Kalender korrigiert das: Neujahr ist exakt zur Wintersonnenwende am 21. Dezember, und ab dort folgen vier gleichmäßige 91-Tage-Jahreszeiten (Winter, Frühling, Sommer, Herbst)! Rechts ticken live die Sekunden im aktuellen Sonnenwend-Jahr samt Countdown zur nächsten Sonnenwende.",
      en: "Why does our regular year start arbitrarily 10 days after the shortest day? The Solstice-Start Calendar fixes that: New Year begins right on Winter Solstice (Dec 21), followed by four equal 91-day seasons! Watch live seconds into the current solstice year and the countdown to the next solstice."
    },
    cal_retail_445: {
      de: "Hinter den Kulissen großer Supermärkte und Handelsketten wird oft gar nicht nach normalen Monaten abgerechnet, sondern nach dem „4-4-5-Retail-Kalender“: Jedes Quartal besteht aus 4 Wochen + 4 Wochen + 5 Wochen (= 13 Wochen), damit man Wochenenden und Umsätze aus verschiedenen Jahren fair vergleichen kann! Hier siehst du live die aktuelle Fiskal-Periode, den Perioden-Fortschritt und den Countdown bis Periodenende.",
      en: "Behind the scenes, major retail chains often skip normal months for the '4-4-5 Fiscal Calendar': each quarter splits into 4 weeks + 4 weeks + 5 weeks (= 13 weeks) so weekend sales stay fairly comparable year to year! Track the current fiscal period, progress bar, and live period-end countdown."
    },
    cal_14_patterns: {
      de: "Wusstest du, dass es in unserem gesamten Gregorianischen Kalender mathematisch nur exakt 14 verschiedene Jahreskalender gibt (7 mögliche Start-Wochentage für Normaljahre + 7 für Schaltjahre)? Dieses Modul zeigt dir sofort, welches der 14 Muster unser aktuelles Jahr – oder irgendein Wunschjahr zwischen 1900 und 2150 – verwendet und welche alten Wandkalender aus der Vergangenheit 1:1 wiederverwendbar sind!",
      en: "Did you know there are only 14 possible Gregorian calendar layouts in total (7 starting weekdays for common years + 7 for leap years)? Check which template this year – or any year from 1900 to 2150 – uses, and discover which vintage wall calendars match it 1:1!"
    },
    cal_gps_week: {
      de: "Jedes Navi im Auto und jedes Smartphone nutzt GPS-Satelliten, die ihre eigene, extrem präzise Zeitrechnung führen: Sie zählen Wochen seit dem 6. Januar 1980 sowie jede einzelne Sekunde der laufenden Woche von 0 bis 604.799! Weil alte GPS-Empfänger nur bis Woche 1023 zählen konnten, gab es berühmte „Rollover“-Sprünge – hier siehst du GPS-Woche, Sekunde der Woche und Rollover-Zyklus live!",
      en: "Every car GPS and smartphone relies on satellites running their own ultra-precise calendar: counting weeks since January 6, 1980 plus the exact Second of Week from 0 to 604,799! Watch the live GPS Week, live Second of Week, and 1024-week rollover counter."
    },
    cal_sidereal: {
      de: "Ein echter Aha-Moment aus der Astronomie: Unsere Erde braucht für eine echte 360°-Drehung um sich selbst gar keine 24 Stunden, sondern nur 23 Stunden, 56 Minuten und 4,09 Sekunden (einen „Sterntag“ – die fehlenden 4 Minuten entstehen, weil sie gleichzeitig um die Sonne wandert)! Hier siehst du die Astronomische Sternzeit (GMST) live neben UTC – und kannst buchstäblich zusehen, wie sie minimal schneller tickt!",
      en: "A genuine astronomy mind-bender: Earth takes only 23 hours, 56 minutes, and 4.09 seconds to complete one true 360° spin relative to the stars (a 'sidereal day')! Watch Greenwich Mean Sidereal Time (GMST) tick right beside solar UTC – visibly outpacing our everyday clock!"
    },
    cal_lilian: {
      de: "Unser moderner Gregorianischer Kalender wurde am 15. Oktober 1582 eingeführt (erfunden vom Arzt und Astronomen Luigi Lilio – damals wurden einfach 10 Tage übersprungen, auf Donnerstag den 4. Oktober folgte direkt Freitag der 15. Oktober!). Das „Lilian-Datum“ zählt schlicht jeden Tag seit jenem historischen 15. Oktober 1582 weiter – inklusive live tickender Sekunden seit unserer Kalenderreform.",
      en: "Our modern Gregorian calendar began on October 15, 1582 (designed by Luigi Lilio – skipping 10 days overnight from Oct 4 straight to Oct 15!). The 'Lilian Date' simply counts every continuous day since that historic launch, plus live ticking seconds since the reform."
    },
    cal_rata_die: {
      de: "Wenn Programmierer Daten zwischen ganz verschiedenen Kalendern (z. B. Hebräisch, Maya und Persisch) umrechnen, nutzen sie oft „Rata Die“ (RD): eine einzige schnörkellose Tagesnummer, bei der der 1. Januar des Jahres 1 einfach Tag 1 ist! Hier siehst du die heutige RD-Nummer (über 739.000 Tage!) samt live tickender Nachkommastelle für die laufende Tageszeit.",
      en: "When software engineers convert dates across completely different calendar systems, they often use 'Rata Die' (RD): a clean continuous day count where January 1, Year 1 is simply Day 1! Watch today's RD number (over 739,000 days!) with live ticking decimal fractions of the day."
    },
    cal_excel_filetime: {
      de: "Wie speichern eigentlich Microsoft Excel, Windows und Apple ein Datum im Inneren? Excel zählt Tage ab 1900 (inklusive eines berühmten Programmierfehlers aus dem Jahr 1983, dem Phantom-29.-Februar-1900!), während Windows NTFS die Zeit in unfassbar feinen 100-Nanosekunden-Schritten seit dem Jahr 1601 zählt! Beide Computer-Uhren (plus Apples 2001-Epoche) siehst du hier live rasen.",
      en: "How do Excel, Windows, and macOS store dates under the hood? Excel counts days since 1900 (preserving a famous 1983 Lotus 1-2-3 leap-year bug!), while Windows NTFS counts astonishingly tiny 100-nanosecond ticks since 1601! Watch all three computing clocks race live."
    },
    cal_jovian_saturn: {
      de: "Auf den Gasriesen Jupiter und Saturn herrschen extreme Zeit-Gegensätze: Ein einziges Jahr dauert gigantische 11,86 Erdjahre (Jupiter) bzw. 29,45 Erdjahre (Saturn) – aber beide Riesenplaneten wirbeln so rasant um ihre eigene Achse, dass ein Tag dort nur 9 Std. 55 Min. bzw. 10 Std. 33 Min. dauert! Hier siehst du beide „Turbo-Planetenuhren“ gleichzeitig live ticken.",
      en: "Gas giants Jupiter and Saturn live by wild extremes: a year lasts a massive 11.86 Earth years on Jupiter and 29.45 Earth years on Saturn – yet both spin so fast that a day lasts only 9h 55m on Jupiter and 10h 33m on Saturn! Watch both turbo planet clocks live."
    },
    cal_venus_mercury: {
      de: "Kann ein einzelner Tag länger dauern als ein ganzes Jahr? Auf unseren inneren Nachbarplaneten ja! Die Venus dreht sich so gemächlich (und obendrein rückwärts!), dass eine volle Umdrehung 243 Erdtage dauert, während sie in nur 224,7 Tagen um die Sonne kreist; auf dem Merkur dauert ein Sonnentag exakt 2 volle Merkurjahre! Beide verrückten Planeten-Kalender laufen hier live in Prozent mit.",
      en: "Can a single day last longer than an entire year? On our inner neighbor planets, yes! Venus spins backwards so slowly that one rotation takes 243 Earth days while its year is only 224.7 days; on Mercury, one sunrise-to-sunrise day lasts exactly 2 full Mercury years! Watch both paradox clocks tick live."
    },
    cal_nakshatras: {
      de: "Während wir am Himmel meist die 12 Sternzeichen der Sonne kennen, unterteilt die jahrtausendealte indische Astronomie die Bahn des Mondes in 27 feine „Mondhäuser“ (Nakshatras – jedes genau 13°20' breit). Da der Mond in rund 27,3 Tagen einmal rund um den Himmel wandert, besucht er fast jeden Tag ein neues Mondhaus! Hier siehst du die exakte Live-Position des Mondes und den Sekunden-Countdown zum nächsten Haus.",
      en: "While Western astronomy highlights 12 solar zodiac signs, ancient Indian astronomy divides the Moon's orbit into 27 'Lunar Mansions' (Nakshatras, 13°20' wide each). Because the Moon completes its orbit in ~27.3 days, it enters a fresh mansion roughly once per day! Watch the Moon's live position and next-mansion countdown."
    },
    cal_solar_cycle: {
      de: "Unsere Sonne hat ihren eigenen, ungefähr 11 Jahre langen „Herzschlag“ (den Schwabe-Sonnenfleckenzyklus), bei dem sich ihr Magnetfeld regelmäßig umpolt und mal mehr, mal weniger Polarlichter auslöst. Ende 2019 startete der aktuelle „Sonnenzyklus 25“! Hier siehst du live seinen Fortschritt in Prozent, die aktuelle Aktivitätsphase, die vergangen Sekunden und die laufende Carrington-Sonnenrotation.",
      en: "Our Sun has its own ~11-year magnetic heartbeat (the Schwabe sunspot cycle) that drives solar storms and auroras. Current 'Solar Cycle 25' began in December 2019! Track its live progress percentage, activity phase, elapsed seconds, and Carrington solar rotation number."
    },
    cal_geologic: {
      de: "Ein demütigender Blick in 4,54 Milliarden Jahre Erdgeschichte: Wir leben heute im Äon Phanerozoikum, in der Ära Känozoikum, in der Epoche Holozän und der Stufe Meghalayum (die vor etwa 4.250 Jahren begann). Stellt man sich die gesamte Erdgeschichte als einen einzigen 24-Stunden-Tag vor, taucht die gesamte geschriebene Menschheitsgeschichte erst in den allerletzten 0,1 Sekunden vor Mitternacht auf!",
      en: "A humbling view across 4.54 billion years of Earth history: today we live in the Phanerozoic Eon, Cenozoic Era, Holocene Epoch, and Meghalayan Age (~4,250 years old). Compressed into one 24-hour day, all of recorded human history happens in the final 0.1 seconds before midnight!"
    },
    cal_shire: {
      de: "Für alle Fantasy- und „Herr der Ringe“-Fans: J. R. R. Tolkien erfand für seine Hobbits einen komplett durchdachten Auenland-Kalender mit 12 Monaten à 30 Tagen (wie Nachjul, Solmath, Rethe und Astron) sowie wochenfreien Jultagen und dem Mittjahrestag! Das schönste Highlight tickt rechts live: der Countdown bis zur nächsten der 7 berühmten Hobbit-Mahlzeiten (vom Frühstück bis zum Zweiten Frühstück und Elfuhr-Imbiss!).",
      en: "For fantasy and Lord of the Rings fans: J.R.R. Tolkien crafted a complete Shire calendar of 12×30-day months (Afteryule, Solmath, Rethe, Astron…) plus off-week Yule and Midyear's days! The best part ticks live on the right: a countdown to the next of the 7 famous Hobbit meals (including Second Breakfast and Elevenses!)."
    },
    cal_galactic: {
      de: "Wie organisiert man eigentlich ein Sternenreich aus tausenden Planeten? Der klassische Sci-Fi-Standardkalender löst das mit 10 gleich großen Monaten à 35 Tagen (mit 5-Tage-Wochen von Primeday bis Benduday) plus 3 großen Festwochen am Jahresende (= 368 Tage)! Dazu tickt live die Galaktische Standardzeit (GST) in Sekunden.",
      en: "How do you schedule a galaxy of thousands of worlds? This classic sci-fi Galactic Standard Calendar uses 10 equal 35-day months (built from 5-day weeks) plus 3 year-end Festival Weeks (= 368 days), paired with live Galactic Standard Time (GST)!"
    },
    cal_eternal_sept: {
      de: "Ein herrlicher Internet-Insider aus der Frühzeit des Netzes: Früher strömten jedes Jahr im September neue Erstsemester-Studenten ins weltweite Diskussionsnetz Usenet – bis AOL im September 1993 Millionen Privatnutzer auf einmal freischaltete und der „Anfänger-September“ nie wieder aufhörte! Seitdem zählen Internet-Veteranen den September 1993 einfach immer weiter – heute ist also live der über 12.000. September 1993!",
      en: "A classic internet legend! Before 1993, new college freshmen flooded Usenet every September – until AOL opened the gates in September 1993 and the wave of newcomers never stopped! Netizens joked that September 1993 never ended – watch today tick live as the 12,000+th day of September 1993!"
    },
    cal_gaming_time: {
      de: "In Videospielen vergeht die Zeit viel schneller als bei uns! Dieses Modul rechnet deinen echten NEON-CHRONOS-Sekundenzähler live in berühmte Spiele-Welten um: Du siehst eine echte Minecraft-Uhr (wo ein ganzer Tag nur 20 Echtzeit-Minuten dauert – inkl. Tag/Nacht-Anzeige!), die aktuelle Jahreszeit in Stardew Valley und wie viele Tage in Skyrim (20× Tempo) seit deinem Zählerstart vergangen sind!",
      en: "Time flies much faster inside video games! This module converts your real NEON CHRONOS counter into famous gaming worlds: watch a live Minecraft clock (1 full day = 20 real minutes, with day/night monster cue!), your current Stardew Valley season, and Skyrim days elapsed since counter start!"
    },
    cal_hekatontad: {
      de: "Wer klare, runde Zeitblöcke liebt, wird die 100-Tage-Hekatontaden mögen: Statt krummer Monatslängen (28, 30, 31 Tage) wird das Jahr einfach in übersichtliche 100-Tage-Abschnitte eingeteilt! Du siehst sofort, in welchem 100-Tage-Block des Jahres (und des 21. Jahrhunderts) wir stehen – inklusive Live-Countdown bis zum nächsten runden 100-Tage-Jubiläum.",
      en: "If you love clean round milestones, you'll enjoy 100-Day Hekatontads: instead of uneven 28/30/31-day months, time is sliced into crisp 100-day blocks! See which 100-day block of the year (and century) we're in plus a live countdown to the next 100-day jubilee."
    },
    cal_liturgical: {
      de: "Wann genau ist eigentlich nächstes Jahr Ostern, Himmelfahrt oder der 1. Advent? Da Ostern immer am ersten Sonntag nach dem ersten Frühlingsvollmond liegt, berechnet dieses Modul alle beweglichen Feste exakt mithilfe der berühmten Gauß-Osterformel! Du siehst live die aktuelle Kirchenjahres-Zeit samt liturgischer Farbe und den sekundengenauen Countdown bis zum nächsten Hochfest.",
      en: "When do Easter, Ascension, Pentecost, and 1st Advent fall this year? Using Carl Friedrich Gauss's exact Easter algorithm, this module displays the current liturgical season and color along with a live second-by-second countdown to the next movable feast!"
    },
    cal_bauernregeln: {
      de: "Schon lange vor Wetter-Apps beobachteten Bauern bestimmte „Lostage“ im Jahr – wie die Eisheiligen im Mai, die Schafskälte im Juni, den berühmten Siebenschläfertag, die heißen Hundstage oder den goldenen Altweibersommer! Dieses Modul zeigt dir live den Countdown zum nächsten historischen Lostag samt überliefertem Bauernregel-Spruch.",
      en: "Long before weather apps, European farmers watched key seasonal markers ('Lostage') – like the May Ice Saints, Seven Sleepers Day, the Dog Days of Summer, and Indian Summer! Track the live countdown to the next traditional weather-lore day with its classic proverb."
    },
    cal_brueckentage: {
      de: "Ein praktischer Urlaubs-Helfer: Das Modul berechnet automatisch alle bundesweiten deutschen Feiertage für das laufende und nächste Jahr, zählt live sekundengenau bis zum nächsten Feiertag herunter und markiert dir sofort alle idealen Dienstags- und Donnerstags-Brückentage, mit denen du aus 1 Urlaubstag gleich ein 4-Tage-Wochenende herausholst!",
      en: "A practical holiday planner: automatically calculates German national holidays for this year and next, counts down live to the next public holiday, and highlights Tue/Thu 'bridge days' where taking just 1 day off creates a 4-day weekend!"
    },
    cal_ogham_trees: {
      de: "Der poetische Keltische Baumkalender ordnet dem Jahr 13 mythologische Baummonate zu je 28 Tagen zu – von der Birke über Eberesche, Esche, Erle, Weide, Eiche und Hasel bis zum Holunder, jeder begleitet von seiner eigenen irischen Ogham-Rune und symbolischen Bedeutung! Dazu ticken live der Fortschritt im aktuellen Baummonat und der Countdown zum nächsten Baumzeichen.",
      en: "The poetic Celtic Ogham Tree Calendar assigns 13 mythological 28-day tree months – from Birch, Rowan, Ash, and Oak to Hazel and Elder – each paired with its ancient Irish Ogham rune and symbolic theme! Track your current tree month and live countdown to the next."
    },
    cal_master_compare: {
      de: "Das große Finale – Modul #200! Hier musst du nicht mehr zwischen einzelnen Kalendern hin- und herklicken: Auf einer einzigen großen Übersichtskarte siehst du heute (live mit-tickend!) – oder jedes beliebige Wunschdatum wie deinen Geburtstag – gleichzeitig in 20 verschiedenen Welt-, Antiken-, Planeten- und Computer-Kalendern nebeneinander: von Gregorianisch und Julianisch über Persisch, Hebräisch, Chinesisch und Äthiopisch bis Mars-Sol, GPS-Woche und Ewiger September!",
      en: "The grand finale – Module #200! No need to jump between tabs: view today (ticking live!) – or any custom date like your birthday – simultaneously across 20 world, ancient, planetary, and computing calendars side by side, from Gregorian, Julian, Persian, Hebrew, Chinese, and Ethiopian to Mars Sol, GPS Week, and Eternal September!"
    }
  });
})(window.NeonChronos = window.NeonChronos || {});
