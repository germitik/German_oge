window.LISTENING_DATA = window.LISTENING_DATA || [];
window.READING_DATA = window.READING_DATA || [];
window.ARTICLES_DATA = window.ARTICLES_DATA || [];

window.LISTENING_DATA.push(
  {
    title: "Вариант 6: Путешествия и транспорт (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Ich reise am liebsten mit dem Zug. Man kann bequem sitzen, aus dem Fenster schauen und ein Buch lesen, ohne im Stau zu stehen. Sprecher B: Für mich ist das Flugzeug die beste Wahl, besonders wenn ich ans Meer fliege. Es spart viel Zeit und man ist in wenigen Stunden am Ziel. Sprecher C: Wir fahren im Urlaub immer mit dem eigenen Auto. So sind wir völlig unabhängig und können jederzeit anhalten, wo es uns gefällt. Sprecher D: Im Sommer mache ich gern Radtouren mit meinen Freunden. Das ist gesund, kostet nichts und man erlebt die Natur hautnah.",
    options: [
      "Этот человек предпочитает экологичный и спортивный способ передвижения.",
      "Этот человек выбирает самый быстрый транспорт для дальних поездок.",
      "Этот человек любит комфортно ехать и любоваться видом из окна.",
      "Этот человек ценит свободу маршрута и возможность делать остановки.",
      "Этот человек обожает путешествовать на круизном лайнере."
    ],
    speakers: [
      { label: "A", correctOpt: 2 },
      { label: "B", correctOpt: 1 },
      { label: "C", correctOpt: 3 },
      { label: "D", correctOpt: 0 }
    ]
  },
  {
    title: "Вариант 7: Интервью о школьной жизни (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Interviewer: Hallo Lukas! In welche Klasse gehst du jetzt? Lukas: Hallo! Ich bin sechzehn Jahre alt und besuche die zehnte Klasse eines Gymnasiums in München. Interviewer: Welches Fach gefällt dir am besten? Lukas: Mein Lieblingsfach ist Biologie, weil wir oft interessante Experimente im Labor machen. Interviewer: Und wie kommst du morgens zur Schule? Lukas: Wenn das Wetter gut ist, fahre ich zwanzig Minuten mit dem Fahrrad. Im Winter nehme ich meistens den Bus. Interviewer: Was machst du nach dem Unterricht? Lukas: Dienstags und donnerstags spiele ich Basketball in der Schulmannschaft.",
    fields: [
      { prompt: "6. Alter von Lukas (Возраст — словом):", answer: "sechzehn" },
      { prompt: "7. Wohnort (Город, где он учится):", answer: "München" },
      { prompt: "8. Lieblingsfach (Любимый предмет):", answer: "Biologie" },
      { prompt: "9. Verkehrsmittel bei gutem Wetter (Транспорт в хорошую погоду):", answer: "Fahrrad" },
      { prompt: "10. Verkehrsmittel im Winter (Транспорт зимой):", answer: "Bus" },
      { prompt: "11. Sportart in der Schulmannschaft (Вид спорта в школьной команде):", answer: "Basketball" }
    ]
  },
  {
    title: "Вариант 8: Свободное время и хобби (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Nach der Schule gehe ich sofort in die Musikschule. Ich übe jeden Tag eine Stunde Klavier, weil ich bald an einem Wettbewerb teilnehme. Sprecher B: Am Wochenende treffe ich mich oft mit meinen Freunden im Stadtpark. Wir machen Fotos von der Natur und bearbeiten sie später am Computer. Sprecher C: Mein größtes Hobby ist Kochen. Ich probiere gern neue Rezepte aus verschiedenen Ländern aus und lade meine Familie zum Essen ein. Sprecher D: Ich sammle alte Postkarten und Briefmarken aus der ganzen Welt. Mein Opa hat mir früher seine Sammlung geschenkt.",
    options: [
      "Этот человек любит готовить блюда разных стран и угощать близких.",
      "Этот человек собирает редкие предметы из разных уголков мира.",
      "Этот человек усердно готовится к музыкальному конкурсу.",
      "Этот человек увлекается фотографией на природе.",
      "Этот человек проводит все выходные в городской библиотеке."
    ],
    speakers: [
      { label: "A", correctOpt: 2 },
      { label: "B", correctOpt: 3 },
      { label: "C", correctOpt: 0 },
      { label: "D", correctOpt: 1 }
    ]
  },
  {
    title: "Вариант 9: В туристическом бюро (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Mitarbeiterin: Guten Tag! Kann ich Ihnen helfen? Tourist: Guten Tag! Ich möchte am Samstag eine Stadtrundfahrt durch Dresden machen. Wann fährt der erste Bus ab? Mitarbeiterin: Der erste Bus startet um neun Uhr dreißig am Hauptbahnhof. Tourist: Wie lange dauert die Tour? Mitarbeiterin: Sie dauert genau zwei Stunden und endet an der Frauenkirche. Tourist: Und was kostet ein Ticket für Schüler? Mitarbeiterin: Für Schüler kostet die Fahrkarte nur acht Euro. Erwachsene zahlen fünfzehn Euro. Tourist: Prima, dann nehme ich ein Schülerticket für Samstag.",
    fields: [
      { prompt: "6. Wochentag der Tour (День недели экскурсии):", answer: "Samstag" },
      { prompt: "7. Stadt der Rundfahrt (Город экскурсии):", answer: "Dresden" },
      { prompt: "8. Abfahrtsort (Место отправления автобуса):", answer: "Hauptbahnhof" },
      { prompt: "9. Dauer in Stunden (Длительность в часах — словом):", answer: "zwei" },
      { prompt: "10. Endpunkt der Tour (Конечная точка маршрута):", answer: "Frauenkirche" },
      { prompt: "11. Ticketpreis für Schüler in Euro (Цена для школьника — словом):", answer: "acht" }
    ]
  },
  {
    title: "Вариант 10: Отношение к покупкам (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Ich kaufe Kleidung fast nur im Internet. Das ist super praktisch, weil man nicht durch volle Geschäfte laufen muss und alles bequem zu Hause anprobieren kann. Sprecher B: Mir macht Shopping in großen Einkaufszentren viel Spaß. Ich gehe dort mit meiner besten Freundin bummeln und wir trinken danach zusammen Kakao. Sprecher C: Ich gehe nur einkaufen, wenn ich wirklich etwas brauche. Meistens schreibe ich vorher eine genaue Liste, damit ich kein unnötiges Geld ausgebe. Sprecher D: Auf dem Flohmarkt finde ich oft tolle Sachen zu sehr niedrigen Preisen. Außerdem ist es gut für die Umwelt, gebrauchte Dinge weiter zu nutzen.",
    options: [
      "Этот человек покупает подержанные вещи ради экономии и экологии.",
      "Этот человек ходит в магазин строго по заранее составленному списку.",
      "Этот человек заказывает одежду онлайн, чтобы не тратить время на магазины.",
      "Этот человек воспринимает шопинг как приятную прогулку с подругой.",
      "Этот человек покупает исключительно дорогую брендовую одежду."
    ],
    speakers: [
      { label: "A", correctOpt: 2 },
      { label: "B", correctOpt: 3 },
      { label: "C", correctOpt: 1 },
      { label: "D", correctOpt: 0 }
    ]
  }
);
window.LISTENING_DATA.push(
  {
    title: "Вариант 11: Объявление в спортивном клубе (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Achtung, liebe Mitglieder unseres Sportvereins! Am kommenden Sonntag findet unser jährliches Sommerfest statt. Wir beginnen um zehn Uhr auf dem großen Sportplatz hinter der Schule. Auf dem Programm stehen Fußball, Volleyball und ein Wettlauf für Kinder und Jugendliche. Für Essen und Getränke ist gesorgt: Es gibt frisches Obst, Kuchen und Mineralwasser. Bei starkem Regen findet das Fest in der neuen Sporthalle statt. Bitte bringt alle eure Sportschuhe mit!",
    fields: [
      { prompt: "6. Wochentag des Festes (День проведения праздника):", answer: "Sonntag" },
      { prompt: "7. Beginn des Festes (Час начала — словом):", answer: "zehn" },
      { prompt: "8. Ort bei gutem Wetter (Место в хорошую погоду):", answer: "Sportplatz" },
      { prompt: "9. Eine Mannschaftssportart (Командный вид спорта):", answer: "Fußball" },
      { prompt: "10. Ort bei Regen (Место в случае дождя):", answer: "Sporthalle" },
      { prompt: "11. Was man mitbringen soll (Что нужно принести с собой):", answer: "Sportschuhe" }
    ]
  },
  {
    title: "Вариант 12: Изучение иностранных языков (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Um neue Wörter besser zu behalten, schaue ich abends Filme auf Deutsch mit Untertiteln. So höre ich die richtige Aussprache und lerne moderne Ausdrücke. Sprecher B: Ich habe eine Brieffreundin aus Österreich. Wir schreiben uns jede Woche lange E-Mails und korrigieren gegenseitig unsere Fehler. Sprecher C: Mir helfen spezielle Lern-Apps auf dem Smartphone. Wenn ich morgens im Bus sitze, mache ich zehn Minuten Grammatikübungen. Sprecher D: Im Sommer war ich zwei Wochen in einem Sprachcamp in Berlin. Dort musste ich den ganzen Tag Deutsch sprechen und habe meine Angst vor Fehlern verloren.",
    options: [
      "Этот человек учит язык через переписку с носителем языка.",
      "Этот человек тренирует грамматику в мобильных приложениях по дороге.",
      "Этот человек преодолел языковой барьер в языковом лагере за границей.",
      "Этот человек смотрит фильмы на иностранном языке с субтитрами.",
      "Этот человек заучивает наизусть страницы из бумажного словаря."
    ],
    speakers: [
      { label: "A", correctOpt: 3 },
      { label: "B", correctOpt: 0 },
      { label: "C", correctOpt: 1 },
      { label: "D", correctOpt: 2 }
    ]
  },
  {
    title: "Вариант 13: Разговор о домашних животных (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Anna: Hallo Max! Hast du eigentlich ein Haustier? Max: Ja, ich habe seit zwei Jahren eine Katze. Sie heißt Luna und hat ein ganz schwarzes Fell. Anna: Wie süß! Und wer kümmert sich um sie? Max: Ich füttere sie jeden Morgen vor der Schule mit Trockenfutter und frischem Wasser. Nachmittags spielen wir oft mit einem kleinen Ball. Anna: Möchtest du auch einen Hund haben? Max: Nein, für einen Hund habe ich leider zu wenig Zeit, weil man mit ihm dreimal täglich spazieren gehen muss.",
    fields: [
      { prompt: "6. Haustier von Max (Питомец Макса):", answer: "Katze" },
      { prompt: "7. Name des Haustiers (Кличка питомца):", answer: "Luna" },
      { prompt: "8. Fellfarbe (Цвет шерсти — прилагательное):", answer: "schwarzes" },
      { prompt: "9. Spielzeug am Nachmittag (Игрушка для игр днём):", answer: "Ball" },
      { prompt: "10. Welches Tier Max nicht hat (Животное, которого нет):", answer: "Hund" },
      { prompt: "11. Wie oft man mit einem Hund spazieren gehen muss (Сколько раз в день — словом):", answer: "dreimal" }
    ]
  },
  {
    title: "Вариант 14: Здоровое питание и еда (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Morgens habe ich meistens wenig Zeit, deshalb esse ich nur schnell ein Müsli mit Joghurt und trinke eine Tasse grünen Tee. Sprecher B: Ich koche am Wochenende gern selbst für meine Familie. Am liebsten mache ich Gemüsesuppe oder Pasta mit frischen Tomaten. Sprecher C: In der Schulpause kaufe ich mir oft ein belegtes Brötchen und einen Apfel in der Cafeteria, weil das gesund ist und Kraft gibt. Sprecher D: Süßigkeiten und Fast Food esse ich fast nie. Ich achte sehr auf meine Gesundheit und trinke jeden Tag zwei Liter stilles Wasser.",
    options: [
      "Этот человек сознательно отказывается от фастфуда и сладостей.",
      "Этот человек покупает полезный перекус в школьном буфете.",
      "Этот человек любит готовить горячие блюда для всей семьи на выходных.",
      "Этот человек предпочитает быстрый и лёгкий завтрак.",
      "Этот человек каждый вечер ужинает в дорогом ресторане."
    ],
    speakers: [
      { label: "A", correctOpt: 3 },
      { label: "B", correctOpt: 2 },
      { label: "C", correctOpt: 1 },
      { label: "D", correctOpt: 0 }
    ]
  },
  {
    title: "Вариант 15: Планы на каникулы (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Sophie: Hallo Tim! Was machst du in den Sommerferien? Tim: Hallo Sophie! Ich fahre im Juli mit meinen Eltern nach Österreich. Wir wollen dort in den Bergen wandern. Sophie: Das klingt super! Wie lange bleibt ihr dort? Tim: Wir bleiben genau zehn Tage in einem kleinen Hotel in der Nähe von Salzburg. Sophie: Und was machst du im August? Tim: Im August besuche ich meine Großeltern auf dem Land. Dort helfe ich meinem Opa im Garten und gehe oft im Fluss angeln.",
    fields: [
      { prompt: "6. Reisemonat (Месяц поездки в Австрию):", answer: "Juli" },
      { prompt: "7. Reiseziel (Страна поездки):", answer: "Österreich" },
      { prompt: "8. Reisedauer in Tagen (Длительность в днях — словом):", answer: "zehn" },
      { prompt: "9. Stadt in der Nähe des Hotels (Город рядом с отелем):", answer: "Salzburg" },
      { prompt: "10. Wen Tim im August besucht (Кого навестит в августе):", answer: "Großeltern" },
      { prompt: "11. Hobby am Fluss mit dem Opa (Занятие на реке — глагол):", answer: "angeln" }
    ]
  }
);

window.LISTENING_DATA.push(
  {
    title: "Вариант 16: Выбор будущей профессии (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Ich liebe Tiere über alles und möchte später Tierärztin werden. Deshalb mache ich in den Ferien ein Praktikum in einer Tierklinik. Sprecher B: Mir machen Mathematik und Informatik großen Spaß. Nach der Schule will ich Programmierer werden und eigene Spiele entwickeln. Sprecher C: Ich arbeite sehr gern mit Kindern zusammen und erkläre ihnen geduldig neue Dinge. Der Beruf als Grundschullehrerin wäre perfekt für mich. Sprecher D: Ich reise gern und spreche schon fließend Englisch und Spanisch. Als Reiseleiter könnte ich viele Länder sehen und Menschen helfen.",
    options: [
      "Этот человек хочет использовать иностранные языки в туризме.",
      "Этот человек мечтает лечить животных и проходит практику в клинике.",
      "Этот человек планирует создавать программы и компьютерные игры.",
      "Этот человек хочет обучать младших школьников.",
      "Этот человек собирается работать шеф-поваром в крупном отеле."
    ],
    speakers: [
      { label: "A", correctOpt: 1 },
      { label: "B", correctOpt: 2 },
      { label: "C", correctOpt: 3 },
      { label: "D", correctOpt: 0 }
    ]
  },
  {
    title: "Вариант 17: Разговор в библиотеке (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Bibliothekarin: Guten Nachmittag! Suchst du ein bestimmtes Buch? Schüler: Ja, ich brauche ein Buch über die Geschichte Berlins für mein Referat. Bibliothekarin: Kein Problem. Schau mal im zweiten Stock im Regal Nummer vier. Dort stehen alle Geschichtsbücher. Schüler: Danke schön! Wie lange darf ich das Buch ausleihen? Bibliothekarin: Die normale Leihfrist beträgt drei Wochen. Hast du deinen Schülerausweis dabei? Schüler: Ja, hier ist er. Und kann ich auch den Computer hier nutzen? Bibliothekarin: Natürlich, die Nutzung ist für Schüler völlig kostenlos.",
    fields: [
      { prompt: "6. Stadt für das Referat (Город, о котором нужен доклад):", answer: "Berlin" },
      { prompt: "7. Stockwerk in der Bibliothek (Этаж — порядковое числительное):", answer: "zweiten" },
      { prompt: "8. Regalnummer (Номер полки — словом):", answer: "vier" },
      { prompt: "9. Leihfrist in Wochen (Срок выдачи в неделях — словом):", answer: "drei" },
      { prompt: "10. Notwendiges Dokument (Необходимый документ):", answer: "Schülerausweis" },
      { prompt: "11. Preis für die Computernutzung (Стоимость компьютера — наречие):", answer: "kostenlos" }
    ]
  },
  {
    title: "Вариант 18: Экология и защита природы (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: In unserer Familie trennen wir sehr sorgfältig den Müll. Papier, Glas und Plastik kommen in verschiedene Tonnen, damit man sie recyceln kann. Sprecher B: Ich fahre fast überall mit dem Fahrrad hin, auch zur Schule. So spare ich Benzin und die Luft in unserer Stadt bleibt sauberer. Sprecher C: Wenn ich ein Zimmer verlasse, mache ich immer sofort das Licht aus. Außerdem ziehe ich das Ladegerät aus der Steckdose, um Strom zu sparen. Sprecher D: Am letzten Samstag habe ich mit meiner Klasse im Stadtwald geholfen. Wir haben zusammen über fünfzig junge Bäume gepflanzt.",
    options: [
      "Этот человек старается экономно расходовать электроэнергию дома.",
      "Этот человек сортирует бытовые отходы для переработки.",
      "Этот человек участвует в посадке молодых деревьев в лесу.",
      "Этот человек выбирает велосипед, чтобы не загрязнять воздух.",
      "Этот человек регулярно сдаёт старую одежду на благотворительность."
    ],
    speakers: [
      { label: "A", correctOpt: 1 },
      { label: "B", correctOpt: 3 },
      { label: "C", correctOpt: 0 },
      { label: "D", correctOpt: 2 }
    ]
  },
  {
    title: "Вариант 19: Заказ билетов в кино (ФИПИ №6–11)",
    typeLabel: "Уровень ФИПИ · Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Kassiererin: Kino Central, guten Tag! Besucher: Guten Tag! Ich möchte gern zwei Karten für den neuen Abenteuerfilm am Freitagabend reservieren. Kassiererin: Gern. Der Film läuft um achtzehn Uhr und um zwanzig Uhr dreißig. Welche Vorstellung möchten Sie? Besucher: Wir nehmen die Vorstellung um achtzehn Uhr. Haben Sie noch Plätze in der Mitte? Kassiererin: Ja, in Reihe sieben sind noch zwei Plätze frei. Besucher: Perfekt! Wie viel kosten die Karten zusammen? Kassiererin: Eine Karte kostet neun Euro, zusammen sind das also achtzehn Euro.",
    fields: [
      { prompt: "6. Anzahl der Karten (Количество билетов — словом):", answer: "zwei" },
      { prompt: "7. Wochentag (День недели сеанса):", answer: "Freitag" },
      { prompt: "8. Uhrzeit der Vorstellung (Час сеанса — словом):", answer: "achtzehn" },
      { prompt: "9. Reihennummer (Номер ряда — словом):", answer: "sieben" },
      { prompt: "10. Preis für eine Karte in Euro (Цена одного билета — словом):", answer: "neun" },
      { prompt: "11. Gesamtpreis in Euro (Общая стоимость — словом):", answer: "achtzehn" }
    ]
  },
  {
    title: "Вариант 20: Интернет и современные технологии (ФИПИ №1–4)",
    typeLabel: "Уровень ФИПИ · Сопоставление (1 лишнее)",
    mode: "match",
    audioText: "Sprecher A: Ohne mein Smartphone könnte ich meinen Alltag kaum organisieren. Ich nutze den Kalender für alle Termine und den Wecker am Morgen. Sprecher B: Für mich ist das Internet vor allem eine große Bibliothek. Wenn ich ein Referat für die Schule schreibe, finde ich dort sofort alle wichtigen Fakten. Sprecher C: Über soziale Netzwerke bleibe ich mit meinen Verwandten in Kontakt, die weit weg in anderen Städten wohnen. Wir schicken uns oft Fotos. Sprecher D: Abends schalte ich mein Handy bewusst aus, damit ich ruhig schlafen kann. Ich finde, man sollte nicht zu viel Zeit vor dem Bildschirm verbringen.",
    options: [
      "Этот человек ограничивает экранное время перед сном ради здоровья.",
      "Этот человек использует интернет для поиска информации к урокам.",
      "Этот человек поддерживает связь с дальними родственниками онлайн.",
      "Этот человек использует смартфон как удобный ежедневник и будильник.",
      "Этот человек самостоятельно разрабатывает компьютерные игры."
    ],
    speakers: [
      { label: "A", correctOpt: 3 },
      { label: "B", correctOpt: 1 },
      { label: "C", correctOpt: 2 },
      { label: "D", correctOpt: 0 }
    ]
  }
);
window.READING_DATA.push(
  {
    title: "Текст 5: Die Geschichte des Fahrrads (ФИПИ №13–19)",
    text: "Vor über zweihundert Jahren, im Jahr 1817, erfand der Deutsche Karl von Drais die erste Laufmaschine. Sie bestand aus Holz und hatte noch keine Pedale – man musste sich mit den Füßen vom Boden abstoßen. Trotzdem war diese Erfindung eine Sensation, weil man damit viel schneller als zu Fuß unterwegs war. Erst später bekam das Fahrzeug Pedale am Vorderrad und wurde 'Hochrad' genannt. Das Fahren auf dem Hochrad war aber sehr gefährlich, da man leicht herunterfallen konnte. Ende des 19. Jahrhunderts entwickelten Ingenieure schließlich das moderne Fahrrad mit zwei gleich großen Rädern, einer Kette und Luftreifen. Heute gibt es weltweit über eine Milliarde Fahrräder, und in vielen Städten sind sie das beliebteste Verkehrsmittel für den Alltag.",
    statements: [
      { text: "Karl von Drais erfand das erste Fahrzeug auf zwei Rädern im 19. Jahrhundert.", answer: 1, explain: "В тексте: im Jahr 1817 (это XIX век)." },
      { text: "Die erste Laufmaschine hatte schon bequeme Pedale aus Metall.", answer: 2, explain: "В тексте: bestand aus Holz und hatte noch keine Pedale." },
      { text: "Mit der Laufmaschine kam man schneller voran als beim Gehen.", answer: 1, explain: "В тексте: viel schneller als zu Fuß unterwegs war." },
      { text: "Das Hochrad war besonders bei Kindern sehr beliebt.", answer: 3, explain: "В тексте ничего не сказано про популярность среди детей." },
      { text: "Das Fahren mit dem Hochrad war mit einem hohen Risiko verbunden.", answer: 1, explain: "В тексте: war aber sehr gefährlich, da man leicht herunterfallen konnte." },
      { text: "Das moderne Fahrrad mit Kette und Luftreifen entstand erst im 20. Jahrhundert.", answer: 2, explain: "В тексте: Ende des 19. Jahrhunderts (конец XIX века)." },
      { text: "Heutzutage gibt es auf der ganzen Welt mehr als eine Milliarde Fahrräder.", answer: 1, explain: "В тексте: weltweit über eine Milliarde Fahrräder." }
    ]
  },
  {
    title: "Текст 6: Schüleraustausch in Deutschland (ФИПИ №13–19)",
    text: "Jedes Jahr nehmen Tausende Jugendliche aus verschiedenen Ländern an einem Schüleraustausch in Deutschland teil. Die meisten Schüler bleiben zwischen drei Monaten und einem ganzen Schuljahr dort. Während dieser Zeit wohnen sie nicht im Hotel, sondern bei einer deutschen Gastfamilie. So lernen sie den echten Alltag, die Traditionen und die Sprache viel schneller als im Unterricht. Am Anfang ist es für viele Austauschschüler gar nicht so leicht, alles auf Deutsch zu verstehen, besonders wenn die Gastfamilie einen lokalen Dialekt spricht. Doch nach einigen Wochen gewöhnen sich die Jugendlichen daran und finden schnell neue Freunde in der Schule. Nach dem Austausch berichten fast alle Teilnehmer, dass sie selbstständiger geworden sind und ihre Sprachkenntnisse enorm verbessert haben.",
    statements: [
      { text: "Ein Schüleraustausch in Deutschland dauert immer genau ein Jahr.", answer: 2, explain: "В тексте: zwischen drei Monaten und einem ganzen Schuljahr." },
      { text: "Während des Austauschs leben die Jugendlichen bei deutschen Familien.", answer: 1, explain: "В тексте: wohnen sie ... bei einer deutschen Gastfamilie." },
      { text: "Die Gastfamilien bekommen für die Aufnahme der Schüler viel Geld vom Staat.", answer: 3, explain: "В тексте нет информации об оплате принимающим семьям." },
      { text: "In den ersten Tagen verstehen manche Schüler wegen des Dialekts nicht alles.", answer: 1, explain: "В тексте: gar nicht so leicht, alles zu verstehen, besonders wenn ... Dialekt spricht." },
      { text: "Die Austauschschüler gehen in Deutschland nicht zur Schule.", answer: 2, explain: "В тексте: finden schnell neue Freunde in der Schule." },
      { text: "Nach einigen Wochen fällt den Jugendlichen die Kommunikation leichter.", answer: 1, explain: "В тексте: nach einigen Wochen gewöhnen sich die Jugendlichen daran." },
      { text: "Viele Teilnehmer fühlen sich nach dem Programm erwachsener und unabhängiger.", answer: 1, explain: "В тексте: dass sie selbstständiger geworden sind." }
    ]
  },
  {
    title: "Текст 7: Warum ist Schlaf so wichtig? (ФИПИ №13–19)",
    text: "Viele Jugendliche gehen abends spät ins Bett, weil sie noch lange am Smartphone sitzen oder Serien schauen. Morgens sind sie dann müde und können sich im Unterricht kaum konzentrieren. Wissenschaftler haben herausgefunden, dass Schüler zwischen vierzehn und siebzehn Jahren mindestens acht bis neun Stunden Schlaf pro Nacht brauchen. Während wir schlafen, erholt sich nicht nur unser Körper, sondern auch das Gehirn arbeitet aktiv: Es sortiert alle Informationen des Tages und speichert neue Vokabeln oder Matheformeln im Langzeitgedächtnis. Wer regelmäßig zu wenig schläft, wird außerdem schneller krank und hat oft schlechte Laune. Experten raten deshalb, eine Stunde vor dem Schlafengehen alle Bildschirme auszuschalten und das Zimmer gut zu lüften.",
    statements: [
      { text: "Viele Teenager schlafen zu wenig wegen moderner Medien am Abend.", answer: 1, explain: "В тексте: spät ins Bett, weil sie noch lange am Smartphone sitzen oder Serien schauen." },
      { text: "Müdigkeit am Morgen hat keinen Einfluss auf die schulischen Leistungen.", answer: 2, explain: "В тексте: können sich im Unterricht kaum konzentrieren." },
      { text: "Jugendliche im Alter von 15 Jahren sollten etwa acht bis neun Stunden schlafen.", answer: 1, explain: "В тексте: zwischen 14 und 17 Jahren mindestens acht bis neun Stunden." },
      { text: "Im Schlaf verarbeitet das Gehirn das Gelernte vom Tag.", answer: 1, explain: "В тексте: sortiert alle Informationen des Tages und speichert neue Vokabeln." },
      { text: "Schlafmangel schwächt das Immunsystem des Menschen.", answer: 1, explain: "В тексте: wird außerdem schneller krank." },
      { text: "Am Wochenende sollte man bis mittags im Bett bleiben.", answer: 3, explain: "В тексте нет советов про сон до обеда в выходные." },
      { text: "Experten empfehlen, kurz vor dem Schlafen noch Nachrichten auf dem Handy zu lesen.", answer: 2, explain: "В тексте: eine Stunde vor dem Schlafengehen alle Bildschirme auszuschalten." }
    ]
  },
  {
    title: "Текст 8: Der Berliner Zoo (ФИПИ №13–19)",
    text: "Der Zoologische Garten Berlin wurde im Jahr 1844 eröffnet und ist damit der älteste Zoo Deutschlands. Er liegt mitten im Zentrum der Hauptstadt, direkt neben dem großen Park Tiergarten. Heute leben dort rund zwanzigtausend Tiere aus fast eintausendzweihundert verschiedenen Arten – damit gehört der Berliner Zoo zu den artenreichsten Zoos der ganzen Welt. Besonders berühmt ist das große Panda-Gehege, das Besucher aus vielen Ländern anzieht. Neben der Unterhaltung für Familien spielt der Zoo eine wichtige Rolle im Naturschutz: Er beteiligt sich an internationalen Programmen zur Rettung seltener Tierarten. Für Schüler und Studenten gibt es an der Kasse ermäßigte Eintrittskarten, und im Sommer finden abends oft spezielle Führungen statt.",
    statements: [
      { text: "In Deutschland gibt es keinen Zoo, der älter ist als der Berliner Zoo.", answer: 1, explain: "В тексте: ist damit der älteste Zoo Deutschlands." },
      { text: "Der Zoo befindet sich weit außerhalb der Stadt Berlin.", answer: 2, explain: "В тексте: liegt mitten im Zentrum der Hauptstadt." },
      { text: "Im Berliner Zoo leben mehr als zwanzigtausend Tierarten.", answer: 2, explain: "В тексте: 20 000 особей (Tiere), но 1200 видов (Arten)." },
      { text: "Die Großen Pandas sind eine der Hauptattraktionen für Touristen.", answer: 1, explain: "В тексте: Besonders berühmt ist das große Panda-Gehege, das Besucher ... anzieht." },
      { text: "Der Zoo hilft dabei, bedrohte Tiere vor dem Aussterben zu schützen.", answer: 1, explain: "В тексте: Programmen zur Rettung seltener Tierarten." },
      { text: "Kinder unter sechs Jahren dürfen den Zoo kostenlos besuchen.", answer: 3, explain: "В тексте сказано про скидки школьникам и студентам, но не про детей до 6 лет." },
      { text: "Schüler zahlen für den Eintritt weniger als Erwachsene.", answer: 1, explain: "В тексте: Für Schüler und Studenten gibt es ... ermäßigte Eintrittskarten." }
    ]
  }
);
window.ARTICLES_DATA.push(
  {
    title: "5. Die Berliner Mauer und ihre Geschichte (Берлинская стена)",
    level: "A2 / ОГЭ",
    text: "Nach dem Zweiten Weltkrieg wurde Deutschland in zwei Teile geteilt: die Bundesrepublik Deutschland im Westen und die DDR im Osten. Auch die Hauptstadt Berlin wurde geteilt. Im Jahr 1961 baute die Regierung der DDR eine hohe Mauer mitten durch die Stadt, damit die Menschen nicht mehr in den Westen fliehen konnten. Fast dreißig Jahre lang trennte diese Mauer Familien und Freunde. Am 9. November 1989 öffneten sich endlich die Grenzen, und die Menschen feierten gemeinsam auf den Straßen. Heute kann man in Berlin noch Reste der Mauer als Denkmal besuchen, zum Beispiel die berühmte East Side Gallery.",
    vocab: {
      "geteilt": "разделённый",
      "hauptstadt": "столица",
      "regierung": "правительство",
      "mauer": "стена",
      "fliehen": "бежать, спасаться бегством",
      "trennte": "разделяла",
      "grenzen": "границы",
      "feierten": "праздновали",
      "reste": "остатки",
      "denkmal": "памятник"
    }
  },
  {
    title: "6. Die deutschen Alpen und die Zugspitze (Немецкие Альпы)",
    level: "A2 / ОГЭ",
    text: "Ganz im Süden Deutschlands, an der Grenze zu Österreich, liegen die bayerischen Alpen. Dort befindet sich auch der höchste Berg Deutschlands: die Zugspitze. Sie ist 2.962 Meter hoch. Vom Gipfel aus hat man bei gutem Wetter einen fantastischen Blick auf über vierhundert Berggipfel in vier Ländern. Man muss aber kein erfahrener Bergsteiger sein, um nach oben zu kommen: Eine moderne Seilbahn bringt die Besucher in nur zehn Minuten bequem auf den Gipfel. Im Winter kann man dort wunderbar Ski fahren, und im Sommer machen viele Touristen lange Wanderungen.",
    vocab: {
      "grenze": "граница",
      "höchste": "самая высокая",
      "gipfel": "вершина",
      "blick": "вид, обзор",
      "erfahrener": "опытный",
      "bergsteiger": "альпинист",
      "seilbahn": "канатная дорога",
      "bequem": "комфортно, удобно",
      "wanderungen": "пешие походы"
    }
  },
  {
    title: "7. Pfand auf Flaschen in Deutschland (Система залога за тару)",
    level: "A2 / ОГЭ",
    text: "Wer in Deutschland im Supermarkt Wasser oder Limonade kauft, bezahlt an der Kasse oft ein bisschen mehr als auf dem Preisschild steht. Das nennt man Pfand. Für eine Plastikflasche zahlt man meistens 25 Cent extra. Wenn die Flasche leer ist, wirft man sie nicht in den normalen Müll, sondern bringt sie zurück in den Supermarkt. Dort gibt es spezielle Pfandautomaten. Man steckt die Flaschen hinein, und der Automat druckt einen Bon aus. Diesen Bon kann man an der Kasse abgeben und bekommt sein Geld zurück. Dieses System hilft sehr dabei, die Umwelt sauber zu halten.",
    vocab: {
      "preisschild": "ценник",
      "pfand": "залог (за тару)",
      "leer": "пустой",
      "müll": "мусор",
      "zurück": "обратно",
      "bon": "чек",
      "abgeben": "сдать, отдать",
      "umwelt": "окружающая среда"
    }
  },
  {
    title: "8. Die Brüder Grimm und ihre Märchen (Братья Гримм)",
    level: "A2 / ОГЭ",
    text: "Jedes Kind kennt Märchen wie Rotkäppchen, Aschenputtel oder Hänsel und Gretel. Gesammelt und aufgeschrieben haben diese Geschichten die Brüder Jacob und Wilhelm Grimm vor über zweihundert Jahren. Sie reisten durch ganz Deutschland und hörten genau zu, wenn ältere Menschen alte Volksmärchen erzählten. Die Brüder Grimm waren aber nicht nur Märchensammler, sondern auch berühmte Sprachwissenschaftler. Sie begannen die Arbeit am größten Wörterbuch der deutschen Sprache. Heute gibt es in Deutschland sogar eine Deutsche Märchenstraße, auf der Touristen alle Orte besuchen können, die mit den Brüdern Grimm verbunden sind.",
    vocab: {
      "märchen": "сказки",
      "rotkäppchen": "Красная Шапочка",
      "aschenputtel": "Золушка",
      "aufgeschrieben": "записали",
      "volksmärchen": "народные сказки",
      "sprachwissenschaftler": "лингвисты, языковеды",
      "wörterbuch": "словарь",
      "orte": "места",
      "verbunden": "связаны"
    }
  },
  {
    title: "9. Fußball als Volkssport in Deutschland (Футбол в Германии)",
    level: "A2 / ОГЭ",
    text: "Fußball ist mit Abstand die beliebteste Sportart in Deutschland. Millionen Menschen spielen selbst in einem Verein oder schauen am Wochenende die Spiele der Bundesliga im Fernsehen und im Stadion. Die deutsche Fußballnationalmannschaft gehört zu den erfolgreichsten Teams der Welt und hat schon viermal die Weltmeisterschaft gewonnen. Auch in vielen Schulen und Parks sieht man nachmittags Kinder und Jugendliche, die zusammen kicken. Für viele Fans ist der Besuch im Stadion ein echtes Erlebnis, bei dem sie gemeinsam singen und ihre Lieblingsmannschaft laut anfeuern.",
    vocab: {
      "verein": "клуб, секция",
      "nationalmannschaft": "национальная сборная",
      "erfolgreichsten": "самых успешных",
      "weltmeisterschaft": "чемпионат мира",
      "gewonnen": "выиграла",
      "kicken": "гонять мяч, играть в футбол",
      "erlebnis": "впечатление, событие",
      "lieblingsmannschaft": "любимая команда",
      "anfeuern": "болеть за, подбадривать"
    }
  }
);
window.READING_DATA.push(
  {
    title: "Текст 13: Das Deutsche Museum in München (ФИПИ №13–19)",
    text: "Das Deutsche Museum in München ist eines der größten und ältesten naturwissenschaftlich-technischen Museen der Welt. Es wurde im Jahr 1903 von dem Ingenieur Oskar von Miller gegründet. Auf einer Ausstellungsfläche von über fünfzigtausend Quadratmetern können Besucher rund achtundzwanzigtausend Objekte aus fünfzig Bereichen der Wissenschaft und Technik sehen – von historischen Segelschiffen und den ersten Flugzeugen bis hin zu modernen Robotern und Raumfahrtkapseln. Das Besondere an diesem Museum ist, dass man viele Experimente selbst ausprobieren darf: Man kann Knöpfe drücken, Hebel bewegen und physikalische Gesetze live erleben. Besonders bei Schulklassen und Familien mit Kindern ist das Museum deshalb extrem beliebt.",
    statements: [
      { text: "Das Deutsche Museum in München beschäftigt sich vor allem mit Kunst und Malerei.", answer: 2, explain: "В тексте: naturwissenschaftlich-technischen Museen (музей естественных наук и техники)." },
      { text: "Oskar von Miller gründete das Museum am Anfang des 20. Jahrhunderts.", answer: 1, explain: "В тексте: wurde im Jahr 1903 ... gegründet." },
      { text: "In der Ausstellung gibt es unter anderem Technik aus der Raumfahrt.", answer: 1, explain: "В тексте: bis hin zu modernen Robotern und Raumfahrtkapseln." },
      { text: "Die Besucher dürfen die Ausstellungsstücke nur anschauen, aber nicht anfassen.", answer: 2, explain: "В тексте: man viele Experimente selbst ausprobieren darf: Man kann Knöpfe drücken..." },
      { text: "Der Eintritt in das Museum ist an Sonntagen für alle Touristen frei.", answer: 3, explain: "В тексте ничего не сказано о бесплатном входе по воскресеньям." },
      { text: "Das Museum zieht viele Schüler und Familien an.", answer: 1, explain: "В тексте: Besonders bei Schulklassen und Familien mit Kindern ist das Museum deshalb extrem beliebt." },
      { text: "Im Museum werden weniger als zehntausend Objekte gezeigt.", answer: 2, explain: "В тексте: rund achtundzwanzigtausend Objekte (около 28 тысяч объектов)." }
    ]
  },
  {
    title: "Текст 14: Schuluniform – Pro und Contra (ФИПИ №13–19)",
    text: "In vielen Ländern tragen Schüler jeden Tag eine einheitliche Schuluniform, während in Deutschland fast alle Jugendlichen in normaler Alltagskleidung zum Unterricht kommen. Über dieses Thema wird an deutschen Schulen oft diskutiert. Befürworter einer Schuluniform sagen, dass sie soziale Unterschiede zwischen armen und reichen Familien unsichtbar macht. Außerdem müssen Schüler morgens nicht lange überlegen, was sie anziehen sollen, und es gibt weniger Streit über teure Markenkleidung. Gegner meinen jedoch, dass Kleidung ein wichtiger Ausdruck der eigenen Persönlichkeit ist und junge Menschen selbst entscheiden sollten, was ihnen gefällt. Zudem ist eine gute Schuluniform oft ziemlich teuer und muss regelmäßig neu gekauft werden, wenn die Kinder wachsen.",
    statements: [
      { text: "An den meisten deutschen Schulen müssen Jugendliche eine Uniform tragen.", answer: 2, explain: "В тексте: in Deutschland fast alle Jugendlichen in normaler Alltagskleidung zum Unterricht kommen." },
      { text: "Eine Schuluniform hilft dabei, finanzielle Unterschiede zwischen Schülern zu verbergen.", answer: 1, explain: "В тексте: soziale Unterschiede zwischen armen und reichen Familien unsichtbar macht." },
      { text: "Mit einer Uniform sparen Jugendliche morgens Zeit bei der Kleiderwahl.", answer: 1, explain: "В тексте: müssen Schüler morgens nicht lange überlegen, was sie anziehen sollen." },
      { text: "Alle Eltern in Deutschland wünschen sich die sofortige Einführung der Schuluniform.", answer: 2, explain: "В тексте: Über dieses Thema wird ... oft diskutiert (есть как сторонники, так и противники)." },
      { text: "Kritiker finden, dass Jugendliche ihren eigenen Stil durch Kleidung zeigen sollten.", answer: 1, explain: "В тексте: Kleidung ein wichtiger Ausdruck der eigenen Persönlichkeit ist." },
      { text: "In deutschen Privatschulen wird die Schuluniform kostenlos ausgegeben.", answer: 3, explain: "В тексте нет информации о бесплатной выдаче формы в частных школах." },
      { text: "Die Anschaffung einer Schuluniform kann für Familien mit hohen Kosten verbunden sein.", answer: 1, explain: "В тексте: ist eine gute Schuluniform oft ziemlich teuer." }
    ]
  },
  {
    title: "Текст 15: Haustiere in der Großstadt (ФИПИ №13–19)",
    text: "In deutschen Großstädten leben heute Millionen Haustiere – am beliebtesten sind Katzen, gefolgt von Hunden, Vögeln und kleinen Nagetieren wie Hamstern oder Meerschweinchen. Für viele Menschen in der Stadt ist ein Tier ein treuer Freund, der gegen Einsamkeit hilft und für gute Laune sorgt. Allerdings bringt ein Haustier in einer Stadtwohnung auch große Verantwortung mit sich. Während Katzen gut in der Wohnung bleiben können, brauchen Hunde jeden Tag mehrere lange Spaziergänge bei jedem Wetter. Deshalb gibt es in vielen Städten inzwischen spezielle Hundeparks, in denen die Tiere frei laufen dürfen. Bevor man sich ein Tier anschafft, sollte man außerdem prüfen, ob der Vermieter der Wohnung damit einverstanden ist.",
    statements: [
      { text: "Hunde sind in deutschen Städten noch beliebter als Katzen.", answer: 2, explain: "В тексте: am beliebtesten sind Katzen, gefolgt von Hunden." },
      { text: "Haustiere helfen vielen Stadtbewohnern, sich weniger allein zu fühlen.", answer: 1, explain: "В тексте: ein treuer Freund, der gegen Einsamkeit hilft." },
      { text: "Katzen müssen dreimal täglich im Park spazieren geführt werden.", answer: 2, explain: "В тексте: Während Katzen gut in der Wohnung bleiben können, brauchen Hunde jeden Tag mehrere lange Spaziergänge." },
      { text: "In einigen Städten gibt es besondere Plätze, wo Hunde ohne Leine rennen können.", answer: 1, explain: "В тексте: spezielle Hundeparks, in denen die Tiere frei laufen dürfen." },
      { text: "Die Tierarztkosten in Großstädten sind doppelt so hoch wie auf dem Land.", answer: 3, explain: "В тексте ничего не говорится о ценах у ветеринаров." },
      { text: "Manchmal braucht man für ein Haustier die Erlaubnis des Wohnungsbesitzers.", answer: 1, explain: "В тексте: sollte man außerdem prüfen, ob der Vermieter der Wohnung damit einverstanden ist." },
      { text: "Die Haltung eines Tieres in der Stadt erfordert viel Zeit und Pflichtbewusstsein.", answer: 1, explain: "В тексте: bringt ein Haustier in einer Stadtwohnung auch große Verantwortung mit sich." }
    ]
  },
  {
    title: "Текст 16: Ferienjobs für Jugendliche (ФИПИ №13–19)",
    text: "Viele Schüler in Deutschland nutzen die langen Sommerferien, um eigenes Geld zu verdienen. Ab dem Alter von fünfzehn Jahren dürfen Jugendliche in den Ferien bis zu vier Wochen pro Jahr arbeiten, sofern die Arbeit nicht gefährlich oder körperlich zu schwer ist. Typische Ferienjobs sind das Austragen von Zeitungen, die Arbeit als Kellner im Eiscafé, das Helfen im Supermarkt oder Nachhilfe für jüngere Schüler. Durch einen Ferienjob können sich Jugendliche nicht nur eigene Wünsche wie ein neues Smartphone oder eine Reise erfüllen, sondern lernen auch, wie man mit Geld umgeht. Außerdem sammeln sie erste praktische Erfahrungen in der Arbeitswelt, was später bei der Berufswahl sehr hilfreich ist.",
    statements: [
      { text: "In Deutschland dürfen Jugendliche schon mit zwölf Jahren in Fabriken arbeiten.", answer: 2, explain: "В тексте: Ab dem Alter von fünfzehn Jahren ... sofern die Arbeit nicht gefährlich oder körperlich zu schwer ist." },
      { text: "Ein Ferienjob darf für Schüler maximal vier Wochen im Jahr dauern.", answer: 1, explain: "В тексте: bis zu vier Wochen pro Jahr arbeiten." },
      { text: "Manche Jugendliche verdienen Geld, indem sie jüngeren Kindern beim Lernen helfen.", answer: 1, explain: "В тексте: Nachhilfe für jüngere Schüler (репетиторство для младших школьников)." },
      { text: "Das verdiente Geld müssen deutsche Schüler komplett an ihre Eltern abgeben.", answer: 2, explain: "В тексте: können sich Jugendliche ... eigene Wünsche ... erfüllen." },
      { text: "Für die Arbeit im Eiscafé bekommen Schüler mindestens zwanzig Euro pro Stunde.", answer: 3, explain: "В тексте не указан размер почасовой оплаты." },
      { text: "Durch Ferienarbeit lernen Teenager den verantwortungsvollen Umgang mit Finanzen.", answer: 1, explain: "В тексте: lernen auch, wie man mit Geld umgeht." },
      { text: "Erste Arbeitserfahrungen helfen Jugendlichen bei der späteren Berufsorientierung.", answer: 1, explain: "В тексте: was später bei der Berufswahl sehr hilfreich ist." }
    ]
  }
);
window.READING_DATA.push(
  {
    title: "Текст 17: Die Erfindung des Buchdrucks (ФИПИ №13–19)",
    text: "Bis zur Mitte des 15. Jahrhunderts mussten alle Bücher mühsam mit der Hand abgeschrieben werden. Das dauerte oft viele Monate oder sogar Jahre, weshalb Bücher extrem teuer waren und nur reiche Menschen oder Klöster sie besitzen konnten. Um das Jahr 1450 erfand der Deutsche Johannes Gutenberg in Mainz den modernen Buchdruck mit beweglichen Metallbuchstaben. Mithilfe seiner Druckerpresse konnte man plötzlich Hunderte Seiten an einem einzigen Tag drucken. Diese Erfindung veränderte die ganze Welt: Bücher wurden viel billiger, Wissen verbreitete sich schnell in ganz Europa und immer mehr Menschen lernten lesen und schreiben. In Mainz gibt es heute ein berühmtes Gutenberg-Museum, in dem man eine originale Gutenberg-Bibel bewundern kann.",
    statements: [
      { text: "Vor Gutenbergs Erfindung wurden Bücher einzeln von Hand kopiert.", answer: 1, explain: "В тексте: mussten alle Bücher mühsam mit der Hand abgeschrieben werden." },
      { text: "Im Mittelalter konnte sich jede normale Familie viele Bücher leisten.", answer: 2, explain: "В тексте: Bücher extrem teuer waren und nur reiche Menschen oder Klöster sie besitzen konnten." },
      { text: "Johannes Gutenberg lebte und arbeitete in der Stadt Mainz.", answer: 1, explain: "В тексте: erfand der Deutsche Johannes Gutenberg in Mainz..." },
      { text: "Durch den Buchdruck sanken die Preise für Bücher deutlich.", answer: 1, explain: "В тексте: Bücher wurden viel billiger." },
      { text: "Gutenberg erfand auch das moderne Papier aus Holz.", answer: 3, explain: "В тексте ничего не сказано об изобретении бумаги." },
      { text: "Dank gedruckter Bücher konnten mehr Menschen lesen lernen.", answer: 1, explain: "В тексте: immer mehr Menschen lernten lesen und schreiben." },
      { text: "Im Gutenberg-Museum in Mainz sind keine echten alten Bibeln mehr erhalten.", answer: 2, explain: "В тексте: in dem man eine originale Gutenberg-Bibel bewundern kann." }
    ]
  },
  {
    title: "Текст 18: Mülltrennung in Deutschland (ФИПИ №13–19)",
    text: "Deutschland gilt weltweit als Vorreiter beim Recycling und der Mülltrennung. Fast vor jedem Wohnhaus stehen mehrere Mülltonnen in verschiedenen Farben, damit der Abfall richtig sortiert werden kann. In die blaue Tonne gehören Papier und Karton, wie alte Zeitungen oder Verpackungen. In die gelbe Tonne oder den gelben Sack kommen Verpackungen aus Plastik und Metall, zum Beispiel Joghurtbecher und Konservendosen. Biomüll wie Obstschalen oder Kaffeesatz wird in der braunen Tonne gesammelt und später zu Kompost verarbeitet. Glasflaschen hingegen wirft man nach Farben sortiert – Weiß, Grün und Braun – in spezielle Glascontainer auf der Straße. Durch dieses System werden wertvolle Rohstoffe gespart und die Natur wird geschützt.",
    statements: [
      { text: "In Deutschland wird der gesamte Hausmüll in einer einzigen Tonne gesammelt.", answer: 2, explain: "В тексте: stehen mehrere Mülltonnen in verschiedenen Farben, damit der Abfall richtig sortiert werden kann." },
      { text: "Alte Zeitungen und Kartons wirft man in die blaue Mülltonne.", answer: 1, explain: "В тексте: In die blaue Tonne gehören Papier und Karton, wie alte Zeitungen..." },
      { text: "Plastikverpackungen gehören in den Biomüll.", answer: 2, explain: "В тексте: In die gelbe Tonne ... kommen Verpackungen aus Plastik und Metall." },
      { text: "Aus organischen Abfällen in der braunen Tonne entsteht Kompost.", answer: 1, explain: "В тексте: Biomüll ... wird in der braunen Tonne gesammelt und später zu Kompost verarbeitet." },
      { text: "Für Glasflaschen gibt es auf den Straßen besondere Container.", answer: 1, explain: "В тексте: wirft man nach Farben sortiert ... in spezielle Glascontainer auf der Straße." },
      { text: "Wer seinen Müll nicht trennt, muss in Deutschland sofort tausend Euro Strafe zahlen.", answer: 3, explain: "В тексте не упоминаются конкретные суммы штрафов." },
      { text: "Mülltrennung hilft dabei, natürliche Ressourcen zu schonen.", answer: 1, explain: "В тексте: Durch dieses System werden wertvolle Rohstoffe gespart und die Natur wird geschützt." }
    ]
  },
  {
    title: "Текст 19: Radfahren als Alltagstransport (ФИПИ №13–19)",
    text: "Für viele Deutsche ist das Fahrrad nicht nur ein Sportgerät für das Wochenende, sondern das wichtigste Verkehrsmittel im Alltag. Besonders in flachen Universitätsstädten wie Münster, Freiburg oder Oldenburg fahren Schüler, Studenten und Berufstätige bei fast jedem Wetter mit dem Rad zur Schule oder ins Büro. Um das Radfahren sicherer zu machen, bauen viele Städte breite Fahrradwege, eigene Fahrradampeln und große Parkhäuser für Räder direkt am Bahnhof. Wer kein eigenes Fahrrad besitzt, kann sich in fast jeder Großstadt per Smartphone-App für wenig Geld ein Leihrad mieten. Radfahren hält fit, spart Benzinkosten und sorgt für weniger Lärm und Abgase in den Innenstädten.",
    statements: [
      { text: "In Deutschland nutzen viele Menschen das Fahrrad nur im Urlaub.", answer: 2, explain: "В тексте: nicht nur ein Sportgerät für das Wochenende, sondern das wichtigste Verkehrsmittel im Alltag." },
      { text: "In Städten wie Münster ist das Fahrrad besonders populär.", answer: 1, explain: "В тексте: Besonders in flachen Universitätsstädten wie Münster..." },
      { text: "An manchen Bahnhöfen gibt es spezielle Parkmöglichkeiten für Fahrräder.", answer: 1, explain: "В тексте: große Parkhäuser für Räder direkt am Bahnhof." },
      { text: "Touristen können in deutschen Städten keine Fahrräder ausleihen.", answer: 2, explain: "В тексте: kann sich in fast jeder Großstadt per Smartphone-App ... ein Leihrad mieten." },
      { text: "Für das Radfahren in der Stadt braucht man in Deutschland einen speziellen Führerschein.", answer: 3, explain: "В тексте ничего не говорится о водительских правах для велосипедистов." },
      { text: "Regelmäßiges Radfahren ist gut für die Gesundheit und den Geldbeutel.", answer: 1, explain: "В тексте: Radfahren hält fit, spart Benzinkosten." },
      { text: "Durch mehr Radfahrer wird die Luft in den Städten sauberer.", answer: 1, explain: "В тексте: sorgt für weniger Lärm und Abgase in den Innenstädten." }
    ]
  },
  {
    title: "Текст 20: Freizeitparks in Deutschland (ФИПИ №13–19)",
    text: "Freizeitparks gehören zu den beliebtesten Ausflugszielen für Familien und Jugendliche in Deutschland. Der größte und bekannteste Park ist der Europa-Park in Rust im Südwesten Deutschlands. Dort gibt es verschiedene Themenbereiche, die wie europäische Länder gestaltet sind – zum Beispiel Italien, Frankreich, Griechenland oder Skandinavien. Besucher können dort nicht nur auf schnellen Achterbahnen fahren, sondern auch bunte Shows, Konzerte und Paraden erleben. Besonders in den Sommerferien und an Wochenenden kommen Zehntausende Gäste aus dem In- und Ausland in den Park. Um lange Warteschlangen an den Kassen zu vermeiden, empfehlen Experten, die Eintrittskarten schon vorher online zu kaufen.",
    statements: [
      { text: "Der Europa-Park liegt im Norden Deutschlands an der Ostsee.", answer: 2, explain: "В тексте: im Südwesten Deutschlands." },
      { text: "Im Europa-Park sind einzelne Bereiche verschiedenen Ländern gewidmet.", answer: 1, explain: "В тексте: verschiedene Themenbereiche, die wie europäische Länder gestaltet sind." },
      { text: "Neben Fahrgeschäften bietet der Park auch Theater- und Musikprogramme an.", answer: 1, explain: "В тексте: sondern auch bunte Shows, Konzerte und Paraden erleben." },
      { text: "Der Park wird nur von deutschen Touristen besucht.", answer: 2, explain: "В тексте: Gäste aus dem In- und Ausland." },
      { text: "Im Winter bleibt der Europa-Park komplett geschlossen.", answer: 3, explain: "В тексте не сказано, закрыт ли парк зимой." },
      { text: "Am Wochenende gibt es im Park meistens besonders viele Besucher.", answer: 1, explain: "В тексте: Besonders in den Sommerferien und an Wochenenden kommen Zehntausende Gäste." },
      { text: "Online-Tickets helfen dabei, an der Kasse Zeit zu sparen.", answer: 1, explain: "В тексте: Um lange Warteschlangen an den Kassen zu vermeiden ... online zu kaufen." }
    ]
  }
);
window.ARTICLES_DATA.push(
  {
    title: "10. Der Rhein – Deutschlands berühmtester Fluss (Река Рейн)",
    level: "A2 / ОГЭ",
    text: "Der Rhein ist über 1.200 Kilometer lang und einer der wichtigsten Flüsse Europas. Er beginnt in den Schweizer Alpen, fließt durch Deutschland und mündet in den Niederlanden in die Nordsee. Besonders malerisch ist das Mittelrheintal zwischen den Städten Bingen und Koblenz. Dort stehen auf den grünen Hügeln über vierzig alte Burgen und Schlösser, und an den Hängen wächst berühmter Wein. Eine Schifffahrt auf dem Rhein ist bei Touristen aus der ganzen Welt sehr beliebt. Außerdem gibt es dort den berühmten Loreley-Felsen, über den es viele alte Sagen und Lieder gibt.",
    vocab: {
      "flüsse": "реки",
      "mündet": "впадает",
      "malerisch": "живописный",
      "hügeln": "холмах",
      "burgen": "крепости, замки",
      "schifffahrt": "прогулка на теплоходе",
      "felsen": "скала",
      "sagen": "легенды, сказания"
    }
  },
  {
    title: "11. Das duale Ausbildungssystem in Deutschland (Дуальное образование)",
    level: "A2 / ОГЭ",
    text: "Nach der Schule gehen nicht alle deutschen Jugendlichen an die Universität. Viele entscheiden sich für eine sogenannte duale Ausbildung. Das bedeutet, dass man einen Beruf gleichzeitig an zwei Orten lernt: Drei oder vier Tage pro Woche arbeitet man direkt in einem Betrieb, zum Beispiel in einer Autowerkstatt, einer Bank oder einem Hotel. An ein bis zwei Tagen besucht man die Berufsschule und lernt dort die Theorie. Das Beste daran ist, dass die Auszubildenden schon während der Lehrzeit jedes Monat ein eigenes Gehalt bekommen und nach zwei bis drei Jahren sehr gute Chancen auf einen festen Arbeitsplatz haben.",
    vocab: {
      "entscheiden": "решаются, выбирают",
      "gleichzeitig": "одновременно",
      "betrieb": "предприятие, фирма",
      "berufsschule": "профессиональное училище",
      "auszubildenden": "ученики (на производстве)",
      "gehalt": "зарплата",
      "fester": "постоянный"
    }
  },
  {
    title: "12. Weihnachten und der Adventskalender (Рождество в Германии)",
    level: "A2 / ОГЭ",
    text: "Weihnachten ist das wichtigste Familienfest in Deutschland und wird am 25. und 26. Dezember gefeiert. Schon vier Wochen vorher beginnt die Adventszeit. Fast jedes Kind bekommt am 1. Dezember einen Adventskalender mit vierundzwanzig kleinen Türchen. Jeden Morgen darf man ein Türchen öffnen und findet dahinter ein Stück Schokolade oder ein kleines Geschenk. Auf den Marktplätzen vieler Städte öffnen im Dezember die traditionellen Weihnachtsmärkte. Dort duftet es nach gebrannten Mandeln, Zimt und Lebkuchen, und die Menschen kaufen Geschenke für ihre Familie.",
    vocab: {
      "gefeiert": "празднуется",
      "türchen": "дверцы, окошки",
      "dahinter": "за ним",
      "marktplätzen": "рыночных площадях",
      "duftet": "пахнет, благоухает",
      "mandeln": "миндаль",
      "zimt": "корица",
      "lebkuchen": "пряники"
    }
  },
  {
    title: "13. Der Schwarzwald – Natur und Tradition (Чёрный лес — Шварцвальд)",
    level: "A2 / ОГЭ",
    text: "Im Südwesten Deutschlands liegt der Schwarzwald, ein großes Mittelgebirge mit dichten, dunklen Tannenwäldern, klaren Seen und tiefen Tälern. Die Region ist ein Paradies für Naturliebhaber: Im Sommer kann man hier hunderte Kilometer wandern oder Mountainbike fahren, und im Winter gibt es viele Skigebiete. Weltberühmt ist der Schwarzwald auch für zwei Traditionen: die kunstvollen Kuckucksuhren aus Holz und die leckere Schwarzwälder Kirschtorte mit Sahne und Kirschen. Viele Bauernhöfe bieten dort außerdem Urlaub auf dem Land für Familien an.",
    vocab: {
      "mittelgebirge": "среднегорье",
      "dichten": "густыми",
      "tannenwäldern": "еловыми лесами",
      "tälern": "долинами",
      "kunstvollen": "искусными",
      "kuckucksuhren": "часы с кукушкой",
      "sahne": "сливки",
      "bauernhöfe": "фермерские хозяйства"
    }
  },
  {
    title: "14. Öffentlicher Nahverkehr in deutschen Städten (Общественный транспорт)",
    level: "A2 / ОГЭ",
    text: "In deutschen Großstädten wie Berlin, Hamburg oder München braucht man im Alltag oft kein eigenes Auto, weil der öffentliche Nahverkehr sehr gut organisiert ist. Es gibt U-Bahnen unter der Erde, S-Bahnen für längere Strecken, Straßenbahnen und Busse. Alle Verkehrsmittel fahren nach einem genauen Fahrplan, und mit einem einzigen Ticket kann man bequem umsteigen. Besonders beliebt bei Schülern und Studenten ist das Deutschlandticket, mit dem man für einen festen Monatspreis alle Regionalzüge, Busse und Bahnen im ganzen Land nutzen kann.",
    vocab: {
      "nahverkehr": "ближний транспорт",
      "strecken": "маршруты, расстояния",
      "straßenbahnen": "трамваи",
      "fahrplan": "расписание",
      "umsteigen": "пересаживаться",
      "monatspreis": "месячная цена",
      "regionalzüge": "региональные поезда"
    }
  },
  {
    title: "15. Ehrenamt und Freiwilligendienst (Волонтёрство и добровольцы)",
    level: "A2 / ОГЭ",
    text: "Nach dem Schulabschluss machen viele junge Deutsche nicht sofort weiter mit dem Studium, sondern entscheiden sich für ein Freiwilliges Soziales Jahr oder ein Freiwilliges Ökologisches Jahr. Zwölf Monate lang arbeiten sie zum Beispiel in einem Krankenhaus, in einem Kindergarten, in einem Sportverein oder in einem Nationalpark. Dabei lernen sie viele neue Menschen kennen, sammeln praktische Lebenserfahrung und finden heraus, welcher Beruf wirklich zu ihnen passt. Für ihre Arbeit bekommen sie ein monatliches Taschengeld und sind sozial versichert.",
    vocab: {
      "schulabschluss": "окончание школы",
      "freiwilliges": "добровольный",
      "krankenhaus": "больница",
      "kindergarten": "детский сад",
      "lebenserfahrung": "жизненный опыт",
      "taschengeld": "карманные деньги",
      "versichert": "застрахованы"
    }
  }
);
