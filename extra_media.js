window.LISTENING_DATA = window.LISTENING_DATA || [];
window.READING_DATA = window.READING_DATA || [];
window.ARTICLES_DATA = window.ARTICLES_DATA || [];

window.LISTENING_DATA.push(
  {
    title: "Вариант 6 (Задания 1–4): Путешествия и транспорт",
    mode: "match",
    audioText: "Sprecher A: Ich reise am liebsten mit dem Zug. Man kann bequem sitzen, aus dem Fenster schauen und ein Buch lesen, ohne im Stau zu stehen. Sprecher B: Für mich ist das Flugzeug die beste Wahl, besonders wenn ich ans Meer fliege. Es spart viel Zeit und man ist in wenigen Stunden am Ziel. Sprecher C: Wir fahren im Urlaub immer mit dem eigenen Auto. So sind wir völlig unabhängig und können jederzeit anhalten, wo es uns gefällt. Sprecher D: Im Sommer mache ich gern Radtouren mit meinen Freunden. Das ist gesund, kostet nichts und man erlebt die Natur hautnah.",
    options: [
      "1. Umweltfreundlich und sportlich unterwegs sein",
      "2. Schnell weite Strecken zurücklegen",
      "3. Entspannt reisen und die Aussicht genießen",
      "4. Flexibel bleiben und Pausen selbst planen",
      "5. Mit dem Schiff über das Meer fahren"
    ],
    items: [
      { label: "Говорящий A", ans: 3, hint: "bequem sitzen, aus dem Fenster schauen." },
      { label: "Говорящий B", ans: 2, hint: "spart viel Zeit, in wenigen Stunden am Ziel." },
      { label: "Говорящий C", ans: 4, hint: "völlig unabhängig, jederzeit anhalten." },
      { label: "Говорящий D", ans: 1, hint: "Radtouren, gesund, Natur hautnah." }
    ]
  },
  {
    title: "Вариант 7 (Задания 6–11): Интервью о школьной жизни",
    mode: "fill",
    audioText: "Interviewer: Hallo Lukas! In welche Klasse gehst du jetzt? Lukas: Hallo! Ich bin sechzehn Jahre alt und besuche die zehnte Klasse eines Gymnasiums in München. Interviewer: Welches Fach gefällt dir am besten? Lukas: Mein Lieblingsfach ist Biologie, weil wir oft interessante Experimente im Labor machen. Interviewer: Und wie kommst du morgens zur Schule? Lukas: Wenn das Wetter gut ist, fahre ich zwanzig Minuten mit dem Fahrrad. Im Winter nehme ich meistens den Bus. Interviewer: Was machst du nach dem Unterricht? Lukas: Dienstags und donnerstags spiele ich Basketball in der Schulmannschaft.",
    items: [
      { label: "6. Возраст Лукаса (цифрой)", ans: "16", hint: "Ich bin sechzehn Jahre alt." },
      { label: "7. Класс (цифрой)", ans: "10", hint: "besuche die zehnte Klasse." },
      { label: "8. Любимый предмет", ans: "Biologie", hint: "Mein Lieblingsfach ist Biologie." },
      { label: "9. Транспорт в хорошую погоду", ans: "Fahrrad", hint: "fahre ich mit dem Fahrrad." },
      { label: "10. Транспорт зимой", ans: "Bus", hint: "Im Winter nehme ich meistens den Bus." },
      { label: "11. Спорт в школьной команде", ans: "Basketball", hint: "spiele ich Basketball." }
    ]
  },
  {
    title: "Вариант 8 (Задания 1–4): Свободное время и хобби",
    mode: "match",
    audioText: "Sprecher A: Nach der Schule gehe ich sofort in die Musikschule. Ich übe jeden Tag eine Stunde Klavier, weil ich bald an einem Wettbewerb teilnehme. Sprecher B: Am Wochenende treffe ich mich oft mit meinen Freunden im Stadtpark. Wir machen Fotos von der Natur und bearbeiten sie später am Computer. Sprecher C: Mein größtes Hobby ist Kochen. Ich probiere gern neue Rezepte aus verschiedenen Ländern aus und lade meine Familie zum Essen ein. Sprecher D: Ich sammle alte Postkarten und Briefmarken aus der ganzen Welt. Mein Opa hat mir früher seine Sammlung geschenkt.",
    options: [
      "1. Kulinarische Ideen testen und Gäste bewirten",
      "2. Seltene Dinge aus verschiedenen Ländern aufbewahren",
      "3. Sich intensiv auf einen musikalischen Auftritt vorbereiten",
      "4. Kreative Bilder draußen machen",
      "5. Bücher in der Bibliothek ausleihen"
    ],
    items: [
      { label: "Говорящий A", ans: 3, hint: "übe jeden Tag Klavier, an einem Wettbewerb teilnehme." },
      { label: "Говорящий B", ans: 4, hint: "machen Fotos von der Natur im Stadtpark." },
      { label: "Говорящий C", ans: 1, hint: "Kochen, neue Rezepte ausprobieren, Familie einladen." },
      { label: "Говорящий D", ans: 2, hint: "sammle alte Postkarten und Briefmarken." }
    ]
  },
  {
    title: "Вариант 9 (Задания 6–11): В туристическом бюро",
    mode: "fill",
    audioText: "Mitarbeiterin: Guten Tag! Kann ich Ihnen helfen? Tourist: Guten Tag! Ich möchte am Samstag eine Stadtrundfahrt durch Dresden machen. Wann fährt der erste Bus ab? Mitarbeiterin: Der erste Bus startet um neun Uhr dreißig am Hauptbahnhof. Tourist: Wie lange dauert die Tour? Mitarbeiterin: Sie dauert genau zwei Stunden und endet an der Frauenkirche. Tourist: Und was kostet ein Ticket für Schüler? Mitarbeiterin: Für Schüler kostet die Fahrkarte nur acht Euro. Erwachsene zahlen fünfzehn Euro. Tourist: Prima, dann nehme ich ein Schülerticket für Samstag.",
    items: [
      { label: "6. День недели экскурсии", ans: "Samstag", hint: "am Samstag eine Stadtrundfahrt." },
      { label: "7. Город экскурсии", ans: "Dresden", hint: "Stadtrundfahrt durch Dresden." },
      { label: "8. Место отправления", ans: "Hauptbahnhof", hint: "startet am Hauptbahnhof." },
      { label: "9. Длительность (в часах, цифрой)", ans: "2", hint: "dauert genau zwei Stunden." },
      { label: "10. Конечная точка", ans: "Frauenkirche", hint: "endet an der Frauenkirche." },
      { label: "11. Цена билета для школьника (цифрой)", ans: "8", hint: "kostet nur acht Euro." }
    ]
  }
);
window.LISTENING_DATA.push(
  {
    title: "Вариант 10 (Задания 1–4): Отношение к покупкам",
    mode: "match",
    audioText: "Sprecher A: Ich kaufe Kleidung fast nur im Internet. Das ist super praktisch, weil man nicht durch volle Geschäfte laufen muss und alles bequem zu Hause anprobieren kann. Sprecher B: Mir macht Shopping in großen Einkaufszentren viel Spaß. Ich gehe dort mit meiner besten Freundin bummeln und wir trinken danach zusammen Kakao. Sprecher C: Ich gehe nur einkaufen, wenn ich wirklich etwas brauche. Meistens schreibe ich vorher eine genaue Liste, damit ich kein unnötiges Geld ausgebe. Sprecher D: Auf dem Flohmarkt finde ich oft tolle Sachen zu sehr niedrigen Preisen. Außerdem ist es gut für die Umwelt, gebrauchte Dinge weiter zu nutzen.",
    options: [
      "1. Sparsam und nachhaltig gebrauchte Sachen kaufen",
      "2. Nur gezielt und nach Plan einkaufen",
      "3. Online bestellen, um Zeit und Stress zu sparen",
      "4. Einkaufen als schönes Treffen mit Freunden erleben",
      "5. Immer die teuersten Markenartikel wählen"
    ],
    items: [
      { label: "Говорящий A", ans: 3, hint: "kaufe Kleidung fast nur im Internet, super praktisch." },
      { label: "Говорящий B", ans: 4, hint: "mit meiner besten Freundin bummeln und Kakao trinken." },
      { label: "Говорящий C", ans: 2, hint: "schreibe vorher eine genaue Liste, kein unnötiges Geld." },
      { label: "Говорящий D", ans: 1, hint: "Flohmarkt, niedrige Preise, gut für die Umwelt." }
    ]
  },
  {
    title: "Вариант 11 (Задания 6–11): Объявление в спортивном клубе",
    mode: "fill",
    audioText: "Achtung, liebe Mitglieder unseres Sportvereins! Am kommenden Sonntag findet unser jährliches Sommerfest statt. Wir beginnen um zehn Uhr auf dem großen Sportplatz hinter der Schule. Auf dem Programm stehen Fußball, Volleyball und ein Wettlauf für Kinder und Jugendliche. Für Essen und Getränke ist gesorgt: Es gibt frisches Obst, Kuchen und Mineralwasser. Bei starkem Regen findet das Fest in der neuen Sporthalle statt. Bitte bringt alle eure Sportschuhe mit!",
    items: [
      { label: "6. День проведения праздника", ans: "Sonntag", hint: "Am kommenden Sonntag findet unser Sommerfest statt." },
      { label: "7. Час начала (цифрой)", ans: "10", hint: "Wir beginnen um zehn Uhr." },
      { label: "8. Место в хорошую погоду", ans: "Sportplatz", hint: "auf dem großen Sportplatz." },
      { label: "9. Один из командных видов спорта", ans: "Fußball", hint: "Auf dem Programm stehen Fußball, Volleyball." },
      { label: "10. Место в случае дождя", ans: "Sporthalle", hint: "findet das Fest in der neuen Sporthalle statt." },
      { label: "11. Что нужно принести с собой", ans: "Sportschuhe", hint: "Bitte bringt alle eure Sportschuhe mit!" }
    ]
  },
  {
    title: "Вариант 12 (Задания 1–4): Изучение иностранных языков",
    mode: "match",
    audioText: "Sprecher A: Um neue Wörter besser zu behalten, schaue ich abends Filme auf Deutsch mit Untertiteln. So höre ich die richtige Aussprache und lerne moderne Ausdrücke. Sprecher B: Ich habe eine Brieffreundin aus Österreich. Wir schreiben uns jede Woche lange E-Mails und korrigieren gegenseitig unsere Fehler. Sprecher C: Mir helfen spezielle Lern-Apps auf dem Smartphone. Wenn ich morgens im Bus sitze, mache ich zehn Minuten Grammatikübungen. Sprecher D: Im Sommer war ich zwei Wochen in einem Sprachcamp in Berlin. Dort musste ich den ganzen Tag Deutsch sprechen und habe meine Angst vor Fehlern verloren.",
    options: [
      "1. Durch schriftlichen Austausch mit Muttersprachlern lernen",
      "2. Digitale Programme auf dem Weg nutzen",
      "3. Im Ausland direkt im Alltag kommunizieren",
      "4. Fremdsprachige Videos zur Verbesserung des Hörverstehens nutzen",
      "5. Dicke Wörterbücher auswendig lernen"
    ],
    items: [
      { label: "Говорящий A", ans: 4, hint: "schaue Filme auf Deutsch mit Untertiteln." },
      { label: "Говорящий B", ans: 1, hint: "Brieffreundin aus Österreich, schreiben E-Mails." },
      { label: "Говорящий C", ans: 2, hint: "spezielle Lern-Apps auf dem Smartphone im Bus." },
      { label: "Говорящий D", ans: 3, hint: "Sprachcamp in Berlin, den ganzen Tag Deutsch sprechen." }
    ]
  },
  {
    title: "Вариант 13 (Задания 6–11): Разговор о домашних животных",
    mode: "fill",
    audioText: "Anna: Hallo Max! Hast du eigentlich ein Haustier? Max: Ja, ich habe seit zwei Jahren eine Katze. Sie heißt Luna und hat ein ganz schwarzes Fell. Anna: Wie süß! Und wer kümmert sich um sie? Max: Ich füttere sie jeden Morgen vor der Schule mit Trockenfutter und frischem Wasser. Nachmittags spielen wir oft mit einem kleinen Ball. Anna: Möchtest du auch einen Hund haben? Max: Nein, für einen Hund habe ich leider zu wenig Zeit, weil man mit ihm dreimal täglich spazieren gehen muss.",
    items: [
      { label: "6. Питомец Макса", ans: "Katze", hint: "ich habe seit zwei Jahren eine Katze." },
      { label: "7. Кличка питомца", ans: "Luna", hint: "Sie heißt Luna." },
      { label: "8. Цвет шерсти питомца", ans: "schwarz", hint: "hat ein ganz schwarzes Fell." },
      { label: "9. Игрушка для игр днём", ans: "Ball", hint: "spielen wir oft mit einem kleinen Ball." },
      { label: "10. Животное, которого у Макса нет", ans: "Hund", hint: "für einen Hund habe ich leider zu wenig Zeit." },
      { label: "11. Сколько раз в день гулять с собакой (цифрой)", ans: "3", hint: "dreimal täglich spazieren gehen." }
    ]
  }
);
window.LISTENING_DATA.push(
  {
    title: "Вариант 14 (Задания 1–4): Здоровое питание и еда",
    mode: "match",
    audioText: "Sprecher A: Morgens habe ich meistens wenig Zeit, deshalb esse ich nur schnell ein Müsli mit Joghurt und trinke eine Tasse grünen Tee. Sprecher B: Ich koche am Wochenende gern selbst für meine Familie. Am liebsten mache ich Gemüsesuppe oder Pasta mit frischen Tomaten. Sprecher C: In der Schulpause kaufe ich mir oft ein belegtes Brötchen und einen Apfel in der Cafeteria, weil das gesund ist und Kraft gibt. Sprecher D: Süßigkeiten und Fast Food esse ich fast nie. Ich achte sehr auf meine Gesundheit und trinke jeden Tag zwei Liter stilles Wasser.",
    options: [
      "1. Bewusst auf ungesunde Lebensmittel verzichten",
      "2. Sich in der Schule einen kleinen gesunden Snack holen",
      "3. Am Wochenende selbst warme Gerichte zubereiten",
      "4. Ein schnelles und leichtes Frühstück bevorzugen",
      "5. Jeden Abend im Restaurant zu Abend essen"
    ],
    items: [
      { label: "Говорящий A", ans: 4, hint: "Morgens wenig Zeit, schnell ein Müsli mit Joghurt." },
      { label: "Говорящий B", ans: 3, hint: "koche am Wochenende gern selbst Gemüsesuppe oder Pasta." },
      { label: "Говорящий C", ans: 2, hint: "In der Schulpause ein Brötchen und einen Apfel kaufen." },
      { label: "Говорящий D", ans: 1, hint: "Süßigkeiten und Fast Food fast nie, zwei Liter Wasser." }
    ]
  },
  {
    title: "Вариант 15 (Задания 6–11): Планы на каникулы",
    mode: "fill",
    audioText: "Sophie: Hallo Tim! Was machst du in den Sommerferien? Tim: Hallo Sophie! Ich fahre im Juli mit meinen Eltern nach Österreich. Wir wollen dort in den Bergen wandern. Sophie: Das klingt super! Wie lange bleibt ihr dort? Tim: Wir bleiben genau zehn Tage in einem kleinen Hotel in der Nähe von Salzburg. Sophie: Und was machst du im August? Tim: Im August besuche ich meine Großeltern auf dem Land. Dort helfe ich meinem Opa im Garten und gehe oft im Fluss angeln.",
    items: [
      { label: "6. Месяц поездки в Австрию", ans: "Juli", hint: "Ich fahre im Juli nach Österreich." },
      { label: "7. Страна поездки", ans: "Österreich", hint: "mit meinen Eltern nach Österreich." },
      { label: "8. Длительность поездки (в днях, цифрой)", ans: "10", hint: "Wir bleiben genau zehn Tage." },
      { label: "9. Город рядом с отелем", ans: "Salzburg", hint: "in der Nähe von Salzburg." },
      { label: "10. Кого Тим навестит в августе (бабушку и дедушку)", ans: "Großeltern", hint: "besuche ich meine Großeltern." },
      { label: "11. Занятие на реке с дедушкой (рыбалка)", ans: "angeln", hint: "gehe oft im Fluss angeln." }
    ]
  },
  {
    title: "Вариант 16 (Задания 1–4): Выбор будущей профессии",
    mode: "match",
    audioText: "Sprecher A: Ich liebe Tiere über alles und möchte später Tierärztin werden. Deshalb mache ich in den Ferien ein Praktikum in einer Tierklinik. Sprecher B: Mir machen Mathematik und Informatik großen Spaß. Nach der Schule will ich Programmierer werden und eigene Spiele entwickeln. Sprecher C: Ich arbeite sehr gern mit Kindern zusammen und erkläre ihnen geduldig neue Dinge. Der Beruf als Grundschullehrerin wäre perfekt für mich. Sprecher D: Ich reise gern und spreche schon fließend Englisch und Spanisch. Als Reiseleiter könnte ich viele Länder sehen und Menschen helfen.",
    options: [
      "1. Fremdsprachen im Tourismus einsetzen",
      "2. Kranken Lebewesen medizinisch helfen",
      "3. Software und digitale Welten erschaffen",
      "4. Jüngere Schüler im Unterricht begleiten",
      "5. Als Koch in einem großen Hotel arbeiten"
    ],
    items: [
      { label: "Говорящий A", ans: 2, hint: "Tierärztin werden, Praktikum in einer Tierklinik." },
      { label: "Говорящий B", ans: 3, hint: "Programmierer werden, eigene Spiele entwickeln." },
      { label: "Говорящий C", ans: 4, hint: "mit Kindern arbeiten, Grundschullehrerin." },
      { label: "Говорящий D", ans: 1, hint: "Englisch und Spanisch, als Reiseleiter viele Länder sehen." }
    ]
  },
  {
    title: "Вариант 17 (Задания 6–11): Разговор в библиотеке",
    mode: "fill",
    audioText: "Bibliothekarin: Guten Nachmittag! Suchst du ein bestimmtes Buch? Schüler: Ja, ich brauche ein Buch über die Geschichte Berlins für mein Referat. Bibliothekarin: Kein Problem. Schau mal im zweiten Stock im Regal Nummer vier. Dort stehen alle Geschichtsbücher. Schüler: Danke schön! Wie lange darf ich das Buch ausleihen? Bibliothekarin: Die normale Leihfrist beträgt drei Wochen. Hast du deinen Schülerausweis dabei? Schüler: Ja, hier ist er. Und kann ich auch den Computer hier nutzen? Bibliothekarin: Natürlich, die Nutzung ist für Schüler völlig kostenlos.",
    items: [
      { label: "6. Город, о котором нужен доклад", ans: "Berlin", hint: "über die Geschichte Berlins." },
      { label: "7. Этаж библиотеки (цифрой)", ans: "2", hint: "im zweiten Stock." },
      { label: "8. Номер полки (цифрой)", ans: "4", hint: "im Regal Nummer vier." },
      { label: "9. Срок выдачи книги (в неделях, цифрой)", ans: "3", hint: "beträgt drei Wochen." },
      { label: "10. Документ, который нужен ученику", ans: "Schülerausweis", hint: "Hast du deinen Schülerausweis dabei?" },
      { label: "11. Стоимость компьютера для школьников (бесплатно)", ans: "kostenlos", hint: "ist für Schüler völlig kostenlos." }
    ]
  }
);
window.LISTENING_DATA.push(
  {
    title: "Вариант 18 (Задания 1–4): Экология и защита природы",
    mode: "match",
    audioText: "Sprecher A: In unserer Familie trennen wir sehr sorgfältig den Müll. Papier, Glas und Plastik kommen in verschiedene Tonnen, damit man sie recyceln kann. Sprecher B: Ich fahre fast überall mit dem Fahrrad hin, auch zur Schule. So spare ich Benzin und die Luft in unserer Stadt bleibt sauberer. Sprecher C: Wenn ich ein Zimmer verlasse, mache ich immer sofort das Licht aus. Außerdem ziehe ich das Ladegerät aus der Steckdose, um Strom zu sparen. Sprecher D: Am letzten Samstag habe ich mit meiner Klasse im Stadtwald geholfen. Wir haben zusammen über fünfzig junge Bäume gepflanzt.",
    options: [
      "1. Im Alltag bewusst Energie verbrauchen",
      "2. Abfälle für die Wiederverwertung sortieren",
      "3. Aktiv neue Pflanzen in der Natur setzen",
      "4. Umweltfreundliche Verkehrsmittel bevorzugen",
      "5. Alte Kleidung an arme Menschen spenden"
    ],
    items: [
      { label: "Говорящий A", ans: 2, hint: "trennen den Müll, Papier, Glas und Plastik." },
      { label: "Говорящий B", ans: 4, hint: "fahre mit dem Fahrrad, die Luft bleibt sauberer." },
      { label: "Говорящий C", ans: 1, hint: "mache das Licht aus, um Strom zu sparen." },
      { label: "Говорящий D", ans: 3, hint: "haben über fünfzig junge Bäume gepflanzt." }
    ]
  },
  {
    title: "Вариант 19 (Задания 6–11): Заказ билетов в кино",
    mode: "fill",
    audioText: "Kassiererin: Kino Central, guten Tag! Besucher: Guten Tag! Ich möchte gern zwei Karten für den neuen Abenteuerfilm am Freitagabend reservieren. Kassiererin: Gern. Der Film läuft um achtzehn Uhr und um zwanzig Uhr dreißig. Welche Vorstellung möchten Sie? Besucher: Wir nehmen die Vorstellung um achtzehn Uhr. Haben Sie noch Plätze in der Mitte? Kassiererin: Ja, in Reihe sieben sind noch zwei Plätze frei. Besucher: Perfekt! Wie viel kosten die Karten zusammen? Kassiererin: Eine Karte kostet neun Euro, zusammen sind das also achtzehn Euro.",
    items: [
      { label: "6. Количество билетов (цифрой)", ans: "2", hint: "Ich möchte gern zwei Karten reservieren." },
      { label: "7. День недели сеанса", ans: "Freitag", hint: "am Freitagabend." },
      { label: "8. Время выбранного сеанса (час, цифрой)", ans: "18", hint: "Wir nehmen die Vorstellung um achtzehn Uhr." },
      { label: "9. Номер ряда (цифрой)", ans: "7", hint: "in Reihe sieben sind noch zwei Plätze frei." },
      { label: "10. Цена одного билета (в евро, цифрой)", ans: "9", hint: "Eine Karte kostet neun Euro." },
      { label: "11. Общая стоимость двух билетов (в евро, цифрой)", ans: "18", hint: "zusammen sind das also achtzehn Euro." }
    ]
  },
  {
    title: "Вариант 20 (Задания 1–4): Интернет и современные технологии",
    mode: "match",
    audioText: "Sprecher A: Ohne mein Smartphone könnte ich meinen Alltag kaum organisieren. Ich nutze den Kalender für alle Termine und den Wecker am Morgen. Sprecher B: Für mich ist das Internet vor allem eine große Bibliothek. Wenn ich ein Referat für die Schule schreibe, finde ich dort sofort alle wichtigen Fakten. Sprecher C: Über soziale Netzwerke bleibe ich mit meinen Verwandten in Kontakt, die weit weg in anderen Städten wohnen. Wir schicken uns oft Fotos. Sprecher D: Abends schalte ich mein Handy bewusst aus, damit ich ruhig schlafen kann. Ich finde, man sollte nicht zu viel Zeit vor dem Bildschirm verbringen.",
    options: [
      "1. Digitale Pausen für die eigene Erholung einlegen",
      "2. Informationen für schulische Aufgaben recherchieren",
      "3. Mit der Familie über große Entfernungen kommunizieren",
      "4. Das Gerät als praktischen Alltagsplaner nutzen",
      "5. Im Internet neue Computerspiele programmieren"
    ],
    items: [
      { label: "Говорящий A", ans: 4, hint: "Alltag organisieren, Kalender für Termine, Wecker." },
      { label: "Говорящий B", ans: 2, hint: "große Bibliothek, Referat für die Schule, Fakten finden." },
      { label: "Говорящий C", ans: 3, hint: "mit Verwandten in Kontakt bleiben, die weit weg wohnen." },
      { label: "Говорящий D", ans: 1, hint: "Abends Handy ausschalten, ruhig schlafen, nicht zu viel Bildschirm." }
    ]
  }
);
window.READING_DATA.push(
  {
    title: "Текст 5 (Задания 13–19): Die Geschichte des Fahrrads",
    text: "Vor über zweihundert Jahren, im Jahr 1817, erfand der Deutsche Karl von Drais die erste Laufmaschine. Sie bestand aus Holz und hatte noch keine Pedale – man musste sich mit den Füßen vom Boden abstoßen. Trotzdem war diese Erfindung eine Sensation, weil man damit viel schneller als zu Fuß unterwegs war. Erst später bekam das Fahrzeug Pedale am Vorderrad und wurde 'Hochrad' genannt. Das Fahren auf dem Hochrad war aber sehr gefährlich, da man leicht herunterfallen konnte. Ende des 19. Jahrhunderts entwickelten Ingenieure schließlich das moderne Fahrrad mit zwei gleich großen Rädern, einer Kette und Luftreifen. Heute gibt es weltweit über eine Milliarde Fahrräder, und in vielen Städten sind sie das beliebteste Verkehrsmittel für den Alltag.",
    statements: [
      { text: "13. Karl von Drais erfand das erste Fahrzeug auf zwei Rädern im 19. Jahrhundert.", ans: 1, hint: "В тексте: im Jahr 1817 (это XIX век) → Richtig (1)." },
      { text: "14. Die erste Laufmaschine hatte schon bequeme Pedale aus Metall.", ans: 2, hint: "В тексте: bestand aus Holz und hatte noch keine Pedale → Falsch (2)." },
      { text: "15. Mit der Laufmaschine kam man schneller voran als beim Gehen.", ans: 1, hint: "В тексте: viel schneller als zu Fuß unterwegs war → Richtig (1)." },
      { text: "16. Das Hochrad war besonders bei Kindern sehr beliebt.", ans: 3, hint: "В тексте ничего не сказано про детей → Steht nicht im Text (3)." },
      { text: "17. Das Fahren mit dem Hochrad war mit einem hohen Risiko verbunden.", ans: 1, hint: "В тексте: war aber sehr gefährlich, da man leicht herunterfallen konnte → Richtig (1)." },
      { text: "18. Das moderne Fahrrad mit Kette und Luftreifen entstand erst im 20. Jahrhundert.", ans: 2, hint: "В тексте: Ende des 19. Jahrhunderts (конец XIX века) → Falsch (2)." },
      { text: "19. Heutzutage gibt es auf der ganzen Welt mehr als eine Milliarde Fahrräder.", ans: 1, hint: "В тексте: weltweit über eine Milliarde Fahrräder → Richtig (1)." }
    ]
  },
  {
    title: "Текст 6 (Задания 13–19): Schüleraustausch in Deutschland",
    text: "Jedes Jahr nehmen Tausende Jugendliche aus verschiedenen Ländern an einem Schüleraustausch in Deutschland teil. Die meisten Schüler bleiben zwischen drei Monaten und einem ganzen Schuljahr dort. Während dieser Zeit wohnen sie nicht im Hotel, sondern bei einer deutschen Gastfamilie. So lernen sie den echten Alltag, die Traditionen und die Sprache viel schneller als im Unterricht. Am Anfang ist es für viele Austauschschüler gar nicht so leicht, alles auf Deutsch zu verstehen, besonders wenn die Gastfamilie einen lokalen Dialekt spricht. Doch nach einigen Wochen gewöhnen sich die Jugendlichen daran und finden schnell neue Freunde in der Schule. Nach dem Austausch berichten fast alle Teilnehmer, dass sie selbstständiger geworden sind und ihre Sprachkenntnisse enorm verbessert haben.",
    statements: [
      { text: "13. Ein Schüleraustausch in Deutschland dauert immer genau ein Jahr.", ans: 2, hint: "В тексте: zwischen drei Monaten und einem ganzen Schuljahr → Falsch (2)." },
      { text: "14. Während des Austauschs leben die Jugendlichen bei deutschen Familien.", ans: 1, hint: "В тексте: wohnen sie ... bei einer deutschen Gastfamilie → Richtig (1)." },
      { text: "15. Die Gastfamilien bekommen für die Aufnahme der Schüler viel Geld vom Staat.", ans: 3, hint: "В тексте нет информации об оплате семьям → Steht nicht im Text (3)." },
      { text: "16. In den ersten Tagen verstehen manche Schüler wegen des Dialekts nicht alles.", ans: 1, hint: "В тексте: gar nicht so leicht, alles zu verstehen, besonders wenn ... Dialekt spricht → Richtig (1)." },
      { text: "17. Die Austauschschüler gehen in Deutschland nicht zur Schule.", ans: 2, hint: "В тексте: finden schnell neue Freunde in der Schule → Falsch (2)." },
      { text: "18. Nach einigen Wochen fällt den Jugendlichen die Kommunikation leichter.", ans: 1, hint: "В тексте: nach einigen Wochen gewöhnen sich die Jugendlichen daran → Richtig (1)." },
      { text: "19. Viele Teilnehmer fühlen sich nach dem Programm erwachsener und unabhängiger.", ans: 1, hint: "В тексте: dass sie selbstständiger geworden sind → Richtig (1)." }
    ]
  },
  {
    title: "Текст 7 (Задания 13–19): Warum ist Schlaf so wichtig?",
    text: "Viele Jugendliche gehen abends spät ins Bett, weil sie noch lange am Smartphone sitzen oder Serien schauen. Morgens sind sie dann müde und können sich im Unterricht kaum konzentrieren. Wissenschaftler haben herausgefunden, dass Schüler zwischen vierzehn und siebzehn Jahren mindestens acht bis neun Stunden Schlaf pro Nacht brauchen. Während wir schlafen, erholt sich nicht nur unser Körper, sondern auch das Gehirn arbeitet aktiv: Es sortiert alle Informationen des Tages und speichert neue Vokabeln oder Matheformeln im Langzeitgedächtnis. Wer regelmäßig zu wenig schläft, wird außerdem schneller krank und hat oft schlechte Laune. Experten raten deshalb, eine Stunde vor dem Schlafengehen alle Bildschirme auszuschalten und das Zimmer gut zu lüften.",
    statements: [
      { text: "13. Viele Teenager schlafen zu wenig wegen moderner Medien am Abend.", ans: 1, hint: "В тексте: spät ins Bett, weil sie noch lange am Smartphone sitzen oder Serien schauen → Richtig (1)." },
      { text: "14. Müdigkeit am Morgen hat keinen Einfluss auf die schulischen Leistungen.", ans: 2, hint: "В тексте: können sich im Unterricht kaum konzentrieren → Falsch (2)." },
      { text: "15. Jugendliche im Alter von 15 Jahren sollten etwa acht bis neun Stunden schlafen.", ans: 1, hint: "В тексте: zwischen 14 und 17 Jahren mindestens acht bis neun Stunden → Richtig (1)." },
      { text: "16. Im Schlaf verarbeitet das Gehirn das Gelernte vom Tag.", ans: 1, hint: "В тексте: sortiert alle Informationen des Tages und speichert neue Vokabeln → Richtig (1)." },
      { text: "17. Schlafmangel schwächt das Immunsystem des Menschen.", ans: 1, hint: "В тексте: wird außerdem schneller krank → Richtig (1)." },
      { text: "18. Am Wochenende sollte man bis mittags im Bett bleiben.", ans: 3, hint: "В тексте нет советов про выходные → Steht nicht im Text (3)." },
      { text: "19. Experten empfehlen, kurz vor dem Schlafen noch Nachrichten auf dem Handy zu lesen.", ans: 2, hint: "В тексте: eine Stunde vor dem Schlafengehen alle Bildschirme auszuschalten → Falsch (2)." }
    ]
  },
  {
    title: "Текст 8 (Задания 13–19): Der Berliner Zoo",
    text: "Der Zoologische Garten Berlin wurde im Jahr 1844 eröffnet und ist damit der älteste Zoo Deutschlands. Er liegt mitten im Zentrum der Hauptstadt, direkt neben dem großen Park Tiergarten. Heute leben dort rund zwanzigtausend Tiere aus fast eintausendzweihundert verschiedenen Arten – damit gehört der Berliner Zoo zu den artenreichsten Zoos der ganzen Welt. Besonders berühmt ist das große Panda-Gehege, das Besucher aus vielen Ländern anzieht. Neben der Unterhaltung für Familien spielt der Zoo eine wichtige Rolle im Naturschutz: Er beteiligt sich an internationalen Programmen zur Rettung seltener Tierarten. Für Schüler und Studenten gibt es an der Kasse ermäßigte Eintrittskarten, und im Sommer finden abends oft spezielle Führungen statt.",
    statements: [
      { text: "13. In Deutschland gibt es keinen Zoo, der älter ist als der Berliner Zoo.", ans: 1, hint: "В тексте: ist damit der älteste Zoo Deutschlands → Richtig (1)." },
      { text: "14. Der Zoo befindet sich weit außerhalb der Stadt Berlin.", ans: 2, hint: "В тексте: liegt mitten im Zentrum der Hauptstadt → Falsch (2)." },
      { text: "15. Im Berliner Zoo leben mehr als zwanzigtausend Tierarten.", ans: 2, hint: "В тексте: 20 000 особей (Tiere), но 1200 видов (Arten) → Falsch (2)." },
      { text: "16. Die Großen Pandas sind eine der Hauptattraktionen für Touristen.", ans: 1, hint: "В тексте: Besonders berühmt ist das große Panda-Gehege, das Besucher ... anzieht → Richtig (1)." },
      { text: "17. Der Zoo hilft dabei, bedrohte Tiere vor dem Aussterben zu schützen.", ans: 1, hint: "В тексте: Programmen zur Rettung seltener Tierarten → Richtig (1)." },
      { text: "18. Kinder unter sechs Jahren dürfen den Zoo kostenlos besuchen.", ans: 3, hint: "В тексте сказано про скидки школьникам и студентам, но не про детей до 6 лет → Steht nicht im Text (3)." },
      { text: "19. Schüler zahlen für den Eintritt weniger als Erwachsene.", ans: 1, hint: "В тексте: Für Schüler und Studenten gibt es ... ermäßigte Eintrittskarten → Richtig (1)." }
    ]
  }
);
window.READING_DATA.push(
  {
    title: "Текст 9 (Задания 13–19): Lesen im digitalen Zeitalter",
    text: "Früher lasen die Menschen Bücher nur auf Papier, doch heute nutzen immer mehr Leser E-Books oder Hörbücher. Ein E-Book-Reader ist sehr leicht und bietet Platz für Tausende Romane – das ist besonders praktisch auf Reisen. Außerdem kann man die Schriftgröße individuell einstellen, was für Menschen mit schwachen Augen ein großer Vorteil ist. Trotzdem zeigen aktuelle Umfragen, dass viele Jugendliche in Deutschland immer noch gedruckte Bücher bevorzugen. Sie mögen den Geruch von frischem Papier und finden es schön, ihre Lieblingsbücher im Regal zu sammeln. Buchhandlungen organisieren deshalb oft Leseabende mit bekannten Autoren, um junge Leser zu begeistern.",
    statements: [
      { text: "13. Auf einem E-Book-Reader kann man sehr viele Bücher gleichzeitig speichern.", ans: 1, hint: "В тексте: bietet Platz für Tausende Romane → Richtig (1)." },
      { text: "14. Bei digitalen Büchern lässt sich die Größe der Buchstaben nicht verändern.", ans: 2, hint: "В тексте: kann man die Schriftgröße individuell einstellen → Falsch (2)." },
      { text: "15. E-Books sind in Deutschland viel billiger als gedruckte Bücher.", ans: 3, hint: "В тексте не сравниваются цены → Steht nicht im Text (3)." },
      { text: "16. Viele junge Deutsche lesen lieber klassische Bücher aus Papier.", ans: 1, hint: "В тексте: viele Jugendliche in Deutschland immer noch gedruckte Bücher bevorzugen → Richtig (1)." },
      { text: "17. Für manche Leser ist das Aussehen der Bücher im eigenen Zimmer wichtig.", ans: 1, hint: "В тексте: finden es schön, ihre Lieblingsbücher im Regal zu sammeln → Richtig (1)." },
      { text: "18. In Buchhandlungen finden manchmal Treffen mit Schriftstellern statt.", ans: 1, hint: "В тексте: organisieren deshalb oft Leseabende mit bekannten Autoren → Richtig (1)." },
      { text: "19. Hörbücher werden heute überhaupt nicht mehr genutzt.", ans: 2, hint: "В тексте: nutzen immer mehr Leser E-Books oder Hörbücher → Falsch (2)." }
    ]
  },
  {
    title: "Текст 10 (Задания 13–19): Ehrenamtliche Arbeit (Волонтёрство)",
    text: "In Deutschland engagieren sich Millionen Menschen freiwillig und ohne Bezahlung für andere – man nennt das 'Ehrenamt'. Auch viele Schüler helfen nach dem Unterricht in verschiedenen Projekten mit. Manche besuchen ältere Nachbarn, kaufen für sie ein oder lesen ihnen aus der Zeitung vor. Andere arbeiten am Wochenende im Tierheim, gehen mit Hunden spazieren oder reinigen die Käfige. Ein Ehrenamt macht nicht nur anderen Menschen eine Freude, sondern bringt auch den Jugendlichen selbst viel: Sie lernen Teamarbeit, übernehmen Verantwortung und sammeln wertvolle Erfahrungen für ihren späteren Beruf. Bei Bewerbungen um einen Ausbildungsplatz achten viele Firmen positiv darauf, ob sich ein junger Mensch sozial engagiert.",
    statements: [
      { text: "13. Für ehrenamtliche Arbeit bekommen die Helfer ein hohes Gehalt.", ans: 2, hint: "В тексте: freiwillig und ohne Bezahlung → Falsch (2)." },
      { text: "14. Einige Jugendliche unterstützen Senioren bei alltäglichen Aufgaben.", ans: 1, hint: "В тексте: besuchen ältere Nachbarn, kaufen für sie ein → Richtig (1)." },
      { text: "15. Im Tierheim dürfen Schüler nur an Werktagen helfen.", ans: 2, hint: "В тексте: arbeiten am Wochenende im Tierheim → Falsch (2)." },
      { text: "16. Freiwillige Arbeit hilft Jugendlichen, soziale Fähigkeiten zu entwickeln.", ans: 1, hint: "В тексте: lernen Teamarbeit, übernehmen Verantwortung → Richtig (1)." },
      { text: "17. Alle Schulen in Deutschland verlangen ein Pflichtpraktikum im Tierheim.", ans: 3, hint: "В тексте нет информации об обязательной школьной практике → Steht nicht im Text (3)." },
      { text: "18. Soziales Engagement kann bei der Suche nach einem Beruf nützlich sein.", ans: 1, hint: "В тексте: Bei Bewerbungen ... achten viele Firmen positiv darauf → Richtig (1)." },
      { text: "19. Nur Erwachsene dürfen in Deutschland ein Ehrenamt übernehmen.", ans: 2, hint: "В тексте: Auch viele Schüler helfen ... mit → Falsch (2)." }
    ]
  },
  {
    title: "Текст 11 (Задания 13–19): Die Erfindung der Jeans",
    text: "Kaum ein Kleidungsstück ist so berühmt wie die Jeans. Erfunden wurde sie im 19. Jahrhundert in den USA von Levi Strauss, einem Auswanderer aus Deutschland. Damals suchten viele Menschen in Kalifornien nach Gold und brauchten extrem robuste Arbeitshosen, die nicht sofort kaputtgingen. Levi Strauss nähte deshalb Hosen aus festem Baumwollstoff und verstärkte die Taschen mit kleinen Metallnieten. Diese Hosen waren so stabil, dass sie schnell bei allen Arbeitern beliebt wurden. Erst in den 1950er-Jahren wurde die Jeans durch bekannte Filmschauspieler zur modernen Alltagskleidung für Jugendliche. Heute trägt fast jeder Mensch auf der Welt Jeans – egal ob in der Schule, in der Freizeit oder sogar im Büro.",
    statements: [
      { text: "13. Der Erfinder der Jeans stammte ursprünglich aus Deutschland.", ans: 1, hint: "В тексте: von Levi Strauss, einem Auswanderer aus Deutschland → Richtig (1)." },
      { text: "14. Die ersten Jeans wurden speziell für reiche Geschäftsleute entworfen.", ans: 2, hint: "В тексте: Goldsucher ... brauchten extrem robuste Arbeitshosen → Falsch (2)." },
      { text: "15. Kleine Metallteile machten die Taschen der Hosen besonders haltbar.", ans: 1, hint: "В тексте: verstärkte die Taschen mit kleinen Metallnieten → Richtig (1)." },
      { text: "16. Die ersten Jeans waren immer dunkelblau gefärbt.", ans: 3, hint: "В тексте не упоминается цвет первых джинсов → Steht nicht im Text (3)." },
      { text: "17. In den 1950er-Jahren wurde die Jeans durch das Kino bei jungen Leuten populär.", ans: 1, hint: "В тексте: in den 1950er-Jahren ... durch bekannte Filmschauspieler → Richtig (1)." },
      { text: "18. Heute darf man Jeans nirgendwo bei der Arbeit tragen.", ans: 2, hint: "В тексте: oder sogar im Büro → Falsch (2)." },
      { text: "19. Die Jeans ist heute ein weltweit verbreitetes Kleidungsstück.", ans: 1, hint: "В тексте: trägt fast jeder Mensch auf der Welt Jeans → Richtig (1)." }
    ]
  },
  {
    title: "Текст 12 (Задания 13–19): Musik und Lernen",
    text: "Viele Schüler hören beim Lernen oder bei den Hausaufgaben gern Musik über Kopfhörer. Doch hilft Musik wirklich beim Denken? Psychologen haben dieses Thema intensiv untersucht. Das Ergebnis zeigt: Es kommt stark auf die Art der Musik und die Aufgabe an. Ruhige Instrumentalmusik ohne Text, zum Beispiel klassische Musik oder sanfte Klavierklänge, kann tatsächlich dabei helfen, sich zu entspannen und konzentriert zu arbeiten. Wenn man jedoch laute Pop- oder Rapmusik mit verständlichem Text hört, wird das Gehirn abgelenkt – besonders beim Lesen oder beim Lernen neuer Fremdsprachenwörter. Fachleute empfehlen deshalb, bei schwierigen Textaufgaben lieber in Ruhe zu lernen und Musik als Belohnung in den Pausen zu hören.",
    statements: [
      { text: "13. Viele Jugendliche hören Musik, während sie Aufgaben für die Schule machen.", ans: 1, hint: "В тексте: hören beim Lernen oder bei den Hausaufgaben gern Musik → Richtig (1)." },
      { text: "14. Jede Art von Musik verbessert automatisch die Konzentration.", ans: 2, hint: "В тексте: Es kommt stark auf die Art der Musik ... an → Falsch (2)." },
      { text: "15. Klassische Musik ohne Gesang kann das Lernen positiv unterstützen.", ans: 1, hint: "В тексте: Ruhige Instrumentalmusik ohne Text ... kann tatsächlich dabei helfen → Richtig (1)." },
      { text: "16. Lieder mit Text stören das Gehirn oft beim Vokabellernen.", ans: 1, hint: "В тексте: mit verständlichem Text ... wird das Gehirn abgelenkt – besonders ... beim Lernen neuer Fremdsprachenwörter → Richtig (1)." },
      { text: "17. Beim Mathematikunterricht in der Schule läuft oft leise Musik.", ans: 3, hint: "В тексте ничего не сказано про уроки математики → Steht nicht im Text (3)." },
      { text: "18. Experten raten, während der Lernpausen Musik zu hören.", ans: 1, hint: "В тексте: Musik als Belohnung in den Pausen zu hören → Richtig (1)." },
      { text: "19. Laute Musik mit Kopfhörern ist für das Gehirn beim Lesen ideal.", ans: 2, hint: "В тексте: laute Pop- oder Rapmusik ... wird das Gehirn abgelenkt → Falsch (2)." }
    ]
  }
);
window.ARTICLES_DATA.push(
  {
    title: "Статья 5: Die Berliner Mauer und ihre Geschichte",
    level: "A2",
    text: "Nach dem Zweiten Weltkrieg wurde Deutschland in zwei Teile geteilt: die Bundesrepublik Deutschland im Westen und die DDR im Osten. Auch die Hauptstadt Berlin wurde geteilt. Im Jahr 1961 baute die Regierung der DDR eine hohe Mauer mitten durch die Stadt, damit die Menschen nicht mehr in den Westen fliehen konnten. Fast dreißig Jahre lang trennte diese Mauer Familien und Freunde. Am 9. November 1989 öffneten sich endlich die Grenzen, und die Menschen feierten gemeinsam auf den Straßen. Heute kann man in Berlin noch Reste der Mauer als Denkmal besuchen, zum Beispiel die berühmte East Side Gallery.",
    vocab: {
      "geteilt": "разделённый",
      "Hauptstadt": "столица",
      "Regierung": "правительство",
      "Mauer": "стена",
      "fliehen": "бежать, спасаться бегством",
      "trennte": "разделяла",
      "Grenzen": "границы",
      "feierten": "праздновали",
      "Reste": "остатки",
      "Denkmal": "памятник"
    }
  },
  {
    title: "Статья 6: Die deutschen Alpen und die Zugspitze",
    level: "A2",
    text: "Ganz im Süden Deutschlands, an der Grenze zu Österreich, liegen die bayerischen Alpen. Dort befindet sich auch der höchste Berg Deutschlands: die Zugspitze. Sie ist 2.962 Meter hoch. Vom Gipfel aus hat man bei gutem Wetter einen fantastischen Blick auf über vierhundert Berggipfel in vier Ländern. Man muss aber kein erfahrener Bergsteiger sein, um nach oben zu kommen: Eine moderne Seilbahn bringt die Besucher in nur zehn Minuten bequem auf den Gipfel. Im Winter kann man dort wunderbar Ski fahren, und im Sommer machen viele Touristen lange Wanderungen.",
    vocab: {
      "Grenze": "граница",
      "befindet sich": "находится",
      "höchste": "самая высокая",
      "Gipfel": "вершина",
      "Blick": "вид, обзор",
      "erfahrener": "опытный",
      "Bergsteiger": "альпинист",
      "Seilbahn": "канатная дорога",
      "bequem": "комфортно, удобно",
      "Wanderungen": "пешие походы"
    }
  },
  {
    title: "Статья 7: Warum gibt es in Deutschland Pfand auf Flaschen?",
    level: "A2",
    text: "Wer in Deutschland im Supermarkt Wasser oder Limonade kauft, bezahlt an der Kasse oft ein bisschen mehr als auf dem Preisschild steht. Das nennt man 'Pfand'. Für eine Plastikflasche zahlt man meistens 25 Cent extra. Wenn die Flasche leer ist, wirft man sie nicht in den normalen Müll, sondern bringt sie zurück in den Supermarkt. Dort gibt es spezielle Pfandautomaten. Man steckt die Flaschen hinein, und der Automat druckt einen Bon aus. Diesen Bon kann man an der Kasse abgeben und bekommt sein Geld zurück. Dieses System hilft sehr dabei, die Umwelt sauber zu halten.",
    vocab: {
      "Preisschild": "ценник",
      "Pfand": "залог (за тару)",
      "leer": "пустой",
      "Müll": "мусор",
      "zurück": "обратно",
      "steckt ... hinein": "вставляет внутрь",
      "druckt ... aus": "распечатывает",
      "Bon": "чек",
      "abgeben": "сдать, отдать",
      "Umwelt": "окружающая среда"
    }
  },
  {
    title: "Статья 8: Die Brüder Grimm und ihre Märchen",
    level: "A2",
    text: "Jedes Kind kennt Märchen wie 'Rotkäppchen', 'Aschenputtel' oder 'Hänsel und Gretel'. Gesammelt und aufgeschrieben haben diese Geschichten die Brüder Jacob und Wilhelm Grimm vor über zweihundert Jahren. Sie reisten durch ganz Deutschland und hörten genau zu, wenn ältere Menschen alte Volksmärchen erzählten. Die Brüder Grimm waren aber nicht nur Märchensammler, sondern auch berühmte Sprachwissenschaftler. Sie begannen die Arbeit am größten Wörterbuch der deutschen Sprache. Heute gibt es in Deutschland sogar eine 'Deutsche Märchenstraße', auf der Touristen alle Orte besuchen können, die mit den Brüdern Grimm verbunden sind.",
    vocab: {
      "Märchen": "сказки",
      "Rotkäppchen": "Красная Шапочка",
      "Aschenputtel": "Золушка",
      "aufgeschrieben": "записали",
      "hörten ... zu": "внимательно слушали",
      "Volksmärchen": "народные сказки",
      "Sprachwissenschaftler": "лингвисты, языковеды",
      "Wörterbuch": "словарь",
      "Orte": "места",
      "verbunden": "связаны"
    }
  },
  {
    title: "Статья 9: Fußball als Volkssport in Deutschland",
    level: "A2",
    text: "Fußball ist mit Abstand die beliebteste Sportart in Deutschland. Millionen Menschen spielen selbst in einem Verein oder schauen am Wochenende die Spiele der Bundesliga im Fernsehen und im Stadion. Die deutsche Fußballnationalmannschaft gehört zu den erfolgreichsten Teams der Welt und hat schon viermal die Weltmeisterschaft gewonnen. Auch in vielen Schulen und Parks sieht man nachmittags Kinder und Jugendliche, die zusammen kicken. Für viele Fans ist der Besuch im Stadion ein echtes Erlebnis, bei dem sie gemeinsam singen und ihre Lieblingsmannschaft laut anfeuern.",
    vocab: {
      "mit Abstand": "с большим отрывом",
      "Verein": "клуб, секция",
      "Nationalmannschaft": "национальная сборная",
      "erfolgreichsten": "самых успешных",
      "Weltmeisterschaft": "чемпионат мира",
      "gewonnen": "выиграла",
      "kicken": "гонять мяч, играть в футбол",
      "Erlebnis": "впечатление, событие",
      "Lieblingsmannschaft": "любимая команда",
      "anfeuern": "болеть за, подбадривать"
    }
  }
);

