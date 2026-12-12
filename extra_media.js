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
