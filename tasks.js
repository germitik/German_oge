window.GRAMMAR_DATA = [
  {
    id: "praesens",
    name: "Präsens (настоящее время)",
    tasks: [
      { text: "Meine Schwester ___ sehr gut Deutsch und Englisch.", word: "SPRECHEN", answer: "spricht", hint: "Сильный глагол sprechen в 3-м лице ед. ч. меняет корневую e → i: spricht." },
      { text: "Wohin ___ du am Wochenende mit deinen Eltern?", word: "FAHREN", answer: "fährst", hint: "Глагол fahren во 2-м лице ед. ч. получает умлаут: du fährst." },
      { text: "Mein Bruder ___ jeden Abend spannende Bücher.", word: "LESEN", answer: "liest", hint: "Сильный глагол lesen (er) меняет e → ie: liest." },
      { text: "Paul ___ oft seinen Großeltern im Garten.", word: "HELFEN", answer: "hilft", hint: "Сильный глагол helfen (er) меняет e → i: hilft." },
      { text: "Was ___ ihr am liebsten in der Freizeit?", word: "MACHEN", answer: "macht", hint: "Местоимение ihr (вы) требует окончания -t: ihr macht." }
    ]
  },
  {
    id: "praeteritum",
    name: "Präteritum (прошедшее время)",
    tasks: [
      { text: "Gestern ___ ich mit meinen Freunden ins Kino.", word: "GEHEN", answer: "ging", hint: "Сильный глагол gehen в Präteritum (ich/er) → ging." },
      { text: "Als Kind ___ mein Vater sehr gerne Fußball.", word: "SPIELEN", answer: "spielte", hint: "Слабый глагол spielen: основа spiel- + суффикс -te." },
      { text: "Im letzten Sommer ___ wir ans Schwarze Meer.", word: "FAHREN", answer: "fuhren", hint: "Сильный глагол fahren (wir) → fuhren." },
      { text: "Leider ___ er gestern keine Zeit für uns.", word: "HABEN", answer: "hatte", hint: "Глагол haben в Präteritum (er) → hatte." },
      { text: "Das Wetter am Sonntag ___ einfach wunderbar.", word: "SEIN", answer: "war", hint: "Глагол sein в Präteritum (ед. ч.) → war." }
    ]
  },
  {
    id: "perfekt",
    name: "Perfekt (разговорное прошедшее)",
    tasks: [
      { text: "Wir haben gestern einen interessanten Film ___.", word: "SEHEN", answer: "gesehen", hint: "Partizip II от сильного глагола sehen → gesehen." },
      { text: "Mein Onkel hat sein altes Auto selbst ___.", word: "REPARIEREN", answer: "repariert", hint: "Глаголы на -ieren не получают приставку ge- → repariert." },
      { text: "Hast du deine Hausaufgaben schon ___?", word: "MACHEN", answer: "gemacht", hint: "Слабый глагол machen → gemacht." },
      { text: "Am Wochenende haben wir unsere Oma ___.", word: "BESUCHEN", answer: "besucht", hint: "Неотделяемая приставка be- → Partizip II без ge-: besucht." },
      { text: "Mein Freund hat mir ein schönes Buch ___.", word: "SCHREIBEN", answer: "geschrieben", hint: "Сильный глагол schreiben в Partizip II → geschrieben." }
    ]
  },
  {
    id: "passiv",
    name: "Passiv (страдательный залог)",
    tasks: [
      { text: "Dieses berühmte Museum ___ im 19. Jahrhundert gebaut.", word: "WERDEN", answer: "wurde", hint: "Präteritum Passiv (ед. ч. Museum) → wurde." },
      { text: "In unserer Schule ___ zwei Fremdsprachen gelernt.", word: "WERDEN", answer: "werden", hint: "Präsens Passiv (мн. ч. Fremdsprachen) → werden." },
      { text: "Der Brief ___ gestern von meinem Bruder geschrieben.", word: "WERDEN", answer: "wurde", hint: "Präteritum Passiv (gestern, ед. ч.) → wurde." },
      { text: "Die neuen Häuser ___ in diesem Stadtteil schnell gebaut.", word: "WERDEN", answer: "werden", hint: "Präsens Passiv (мн. ч. Häuser) → werden." }
    ]
  },
  {
    id: "adjektive",
    name: "Степени сравнения прилагательных",
    tasks: [
      { text: "Der Baikalsee ist der ___ See der Welt.", word: "TIEF", answer: "tiefste", hint: "Превосходная степень после артикля der → tiefste." },
      { text: "Im Sommer sind die Tage ___ als im Winter.", word: "LANG", answer: "länger", hint: "Сравнительная степень с умлаутом: lang → länger." },
      { text: "Dieses Buch ist viel ___ als der Film.", word: "INTERESSANT", answer: "interessanter", hint: "Сравнительная степень перед als → interessanter." },
      { text: "Deutsch gefällt mir ___ als Mathematik.", word: "GUT", answer: "besser", hint: "Исключение: gut → besser → am besten." },
      { text: "Im Herbst regnet es ___ als im Sommer.", word: "VIEL", answer: "mehr", hint: "Исключение: viel → mehr → am meisten." }
    ]
  },
  {
    id: "plural",
    name: "Множественное число существительных",
    tasks: [
      { text: "In unserer Stadt gibt es viele moderne ___.", word: "SCHULE", answer: "Schulen", hint: "Множественное число от die Schule → die Schulen." },
      { text: "Auf dem Tisch liegen drei rote ___.", word: "APFEL", answer: "Äpfel", hint: "Множественное число от der Apfel → die Äpfel." },
      { text: "Im Park spielen viele kleine ___.", word: "KIND", answer: "Kinder", hint: "Множественное число от das Kind → die Kinder." },
      { text: "In der Bibliothek stehen tausend ___.", word: "BUCH", answer: "Bücher", hint: "Множественное число от das Buch → die Bücher." }
    ]
  },
  {
    id: "pronomen",
    name: "Местоимения (личные и притяжательные)",
    tasks: [
      { text: "Ich sehe ___ jeden Tag in der Schule.", word: "ER", answer: "ihn", hint: "Akkusativ от er (кого? его) → ihn." },
      { text: "Kannst du ___ bitte bei dieser Aufgabe helfen?", word: "ICH", answer: "mir", hint: "После глагола helfen нужен Dativ: ich → mir." },
      { text: "Wir besuchen ___ Großeltern jedes Wochenende.", word: "WIR", answer: "unsere", hint: "Притяжательное местоимение для wir (мн. ч. Großeltern) → unsere." },
      { text: "Der Lehrer erklärt ___ die neue Regel.", word: "WIR", answer: "uns", hint: "Dativ от wir (кому? нам) → uns." }
    ]
  },
  {
    id: "numeralien",
    name: "Порядковые числительные",
    tasks: [
      { text: "Heute ist der ___ Mai.", word: "NEUN", answer: "neunte", hint: "Порядковое числительное от 1 до 19 с артиклем der → neunte." },
      { text: "Meine Familie wohnt im ___ Stock.", word: "DREI", answer: "dritten", hint: "Исключение: drei → dritte (в Dativ после im: im dritten)." },
      { text: "Der ___ September ist der Tag des Wissens.", word: "EINS", answer: "erste", hint: "Исключение: eins → der erste." },
      { text: "Mein Bruder lernt in der ___ Klasse.", word: "SIEBEN", answer: "siebten", hint: "Исключение: sieben → siebte (в Dativ: in der siebten)." }
    ]
  }
];
window.WORDFORM_DATA = [
  {
    id: "wf_nouns",
    name: "Суффиксы существительных (-ung, -heit, -keit, -er)",
    tasks: [
      { text: "Gute ___ ist sehr wichtig für jeden Menschen.", word: "BILDEN", answer: "Bildung", hint: "От глагола bilden с помощью суффикса -ung образуем die Bildung (образование)." },
      { text: "Sport und richtige Ernährung helfen unserer ___.", word: "GESUND", answer: "Gesundheit", hint: "От прилагательного gesund с суффиксом -heit → die Gesundheit (здоровье)." },
      { text: "Im Internet gibt es viele ___ zum Lernen.", word: "MÖGLICH", answer: "Möglichkeiten", hint: "От möglich → die Möglichkeit, во множественном числе: Möglichkeiten." },
      { text: "Unser ___ erklärt die Grammatik sehr klar.", word: "LEHREN", answer: "Lehrer", hint: "От глагола lehren с суффиксом -er → der Lehrer (учитель)." },
      { text: "Diese ___ zwischen den Schülern dauert schon lange.", word: "FREUND", answer: "Freundschaft", hint: "От der Freund с суффиксом -schaft → die Freundschaft (дружба)." }
    ]
  },
  {
    id: "wf_adj",
    name: "Суффиксы прилагательных (-ig, -lich, -isch, -los)",
    tasks: [
      { text: "Heute ist das Wetter sehr warm und ___.", word: "SONNE", answer: "sonnig", hint: "От существительного die Sonne с суффиксом -ig → sonnig (солнечный)." },
      { text: "Unsere neuen Nachbarn sind sehr nett und ___.", word: "FREUND", answer: "freundlich", hint: "От der Freund с суффиксом -lich → freundlich (дружелюбный)." },
      { text: "Ich lese gern ___ Literatur im Original.", word: "DEUTSCHLAND", answer: "deutsche", hint: "От Deutschland → deutsch (в Akkusativ ж. р. без артикля: deutsche)." },
      { text: "Ohne Wörterbuch war der Text für mich ___ zu verstehen.", word: "MÖGLICH", answer: "unmöglich", hint: "Отрицательная приставка un- → unmöglich (невозможно)." },
      { text: "Der Himmel im Sommer ist oft blau und ___.", word: "WOLKE", answer: "wolkenlos", hint: "Суффикс -los означает отсутствие признака → wolkenlos (безоблачный)." }
    ]
  }
];
window.TRAPS_DATA = [
  {
    id: "trap_past",
    name: "Präteritum vs. Perfekt (выбор формы)",
    tasks: [
      { text: "В диалоге: — Was hast du gestern Abend gemacht? — Ich ___ ein Buch gelesen.", options: ["habe", "bin", "war"], correctIdx: 0, hint: "Глагол lesen переходный (читать что?) и не означает движение, поэтому в Perfekt берём haben." },
      { text: "В диалоге: — Wohin seid ihr im Sommer gefahren? — Wir ___ nach Sotschi gefahren.", options: ["haben", "sind", "wurden"], correctIdx: 1, hint: "Глагол fahren означает движение из точки А в точку Б, поэтому используется вспомогательный глагол sein." },
      { text: "В связном рассказе о прошлом: Es war Sonntag. Die Sonne schien und wir ___ in den Park.", options: ["gingen", "gehen", "gegangen"], correctIdx: 0, hint: "В литературном повествовании о прошлом используется односоставный Präteritum (gingen)." }
    ]
  },
  {
    id: "trap_passiv",
    name: "Aktiv vs. Passiv (кто выполняет действие?)",
    tasks: [
      { text: "Dieses alte Schloss ___ im 18. Jahrhundert von einem berühmten Architekten gebaut.", options: ["wurde", "hat", "baute"], correctIdx: 0, hint: "Замок не строил сам себя — он «был построен» (Präteritum Passiv: wurde gebaut)." },
      { text: "Mein Großvater ___ dieses Haus vor dreißig Jahren selbst gebaut.", options: ["hat", "wurde", "wird"], correctIdx: 0, hint: "Дедушка сам выполнил действие (Aktiv в Perfekt: hat gebaut)." }
    ]
  },
  {
    id: "trap_conj",
    name: "Слова-ловушки: als vs. wenn / kein vs. nicht",
    tasks: [
      { text: "___ ich sieben Jahre alt war, ging ich in die erste Klasse.", options: ["Als", "Wenn", "Wann"], correctIdx: 0, hint: "Для однократного действия или периода в прошлом («когда мне было 7 лет») всегда ставится союз Als." },
      { text: "Ich habe heute leider ___ Zeit für das Kino.", options: ["keine", "nicht", "nein"], correctIdx: 0, hint: "Перед существительным без артикля (Zeit — ж. р.) для отрицания используется kein → keine Zeit." }
    ]
  }
];
window.LISTENING_DATA = [
  {
    title: "Вариант 1: Свободное время и хобби (ФИПИ №1–4)",
    typeLabel: "Сопоставление (1 утверждение лишнее)",
    mode: "match",
    audioText: "Sprecher A: Ich verbringe meine Freizeit am liebsten draußen. Nach der Schule fahre ich oft mit dem Fahrrad im Park. Sprecher B: Bücher sind meine größte Leidenschaft. Am Wochenende lese ich stundenlang spannende Romane. Sprecher C: Ohne Musik kann ich mir keinen Tag vorstellen. Ich spiele Gitarre in unserer Schulband. Sprecher D: Ich koche sehr gern für meine Familie und probiere oft neue Rezepte aus.",
    options: [
      "Этот человек любит читать книги в свободное время.",
      "Этот человек увлекается приготовлением еды.",
      "Этот человек предпочитает активный отдых на свежем воздухе.",
      "Этот человек занимается рисованием в художественной школе.",
      "Этот человек играет на музыкальном инструменте."
    ],
    speakers: [
      { label: "A", correctOpt: 2 },
      { label: "B", correctOpt: 0 },
      { label: "C", correctOpt: 4 },
      { label: "D", correctOpt: 1 }
    ]
  },
  {
    title: "Вариант 2: Интервью со школьником (ФИПИ №6–11)",
    typeLabel: "Вписать 1 слово без артикля",
    mode: "fill",
    audioText: "Hallo! Ich heiße Lukas und wohne in München. Meine Schule ist sehr groß und modern. Mein Lieblingsfach ist Biologie, weil ich Tiere und die Natur sehr mag. Nach dem Unterricht spiele ich zweimal pro Woche Tennis. In der Zukunft möchte ich Arzt werden, um Menschen zu helfen.",
    fields: [
      { prompt: "6. Wohnort (Город проживания):", answer: "München" },
      { prompt: "7. Lieblingsfach (Любимый предмет):", answer: "Biologie" },
      { prompt: "8. Sportart (Вид спорта):", answer: "Tennis" },
      { prompt: "9. Berufswunsch (Будущая профессия):", answer: "Arzt" }
    ]
  }
];
window.READING_DATA = [
  {
    title: "Текст 1: Ночные поезда в Европе (ФИПИ №13–19)",
    text: "Immer mehr junge Menschen in Deutschland reisen heute lieber mit dem Zug als mit dem Flugzeug. Besonders beliebt sind moderne Nachtzüge. Man steigt am Abend in Berlin ein, schläft in einem bequemen Abteil und wacht am nächsten Morgen schon in Wien oder Zürich auf. Das spart nicht nur Zeit und Geld für ein Hotel, sondern schützt auch die Umwelt, weil Züge viel weniger CO2 produzieren als Flugzeuge. Allerdings muss man die Fahrkarten oft mehrere Monate im Voraus kaufen, denn die Plätze sind schnell ausverkauft.",
    statements: [
      { text: "Viele deutsche Jugendliche ziehen heute die Bahn dem Flugzeug vor.", answer: 1, explain: "В тексте: «reisen heute lieber mit dem Zug als mit dem Flugzeug» (Richtig)." },
      { text: "In den Nachtzügen gibt es keine Möglichkeit zu schlafen.", answer: 2, explain: "В тексте сказано обратное: «schläft in einem bequemen Abteil» (Falsch)." },
      { text: "Nachtzüge fahren von Berlin auch direkt nach Paris.", answer: 3, explain: "В тексте упомянуты только Вена и Цюрих, про Париж ничего не сказано (Steht nicht im Text)." },
      { text: "Tickets für Nachtzüge sollte man frühzeitig buchen.", answer: 1, explain: "В тексте: «muss man die Fahrkarten oft mehrere Monate im Voraus kaufen» (Richtig)." }
    ]
  }
];

window.ARTICLES_DATA = [
  {
    title: "Umweltschutz im Alltag (Экология в повседневной жизни)",
    level: "A2 / ОГЭ",
    text: "Jeder Mensch kann jeden Tag etwas für die Umwelt tun. In Deutschland trennen fast alle Familien ihren Müll. Papier, Glas, Plastik und Biomüll kommen in verschiedene Tonnen. Außerdem kaufen viele Leute im Supermarkt keine Plastiktüten mehr, sondern nehmen eine eigene Tasche aus Stoff mit.",
    vocab: {
      "umwelt": "окружающая среда",
      "trennen": "разделять, сортировать",
      "müll": "мусор",
      "verschiedene": "разные",
      "tonnen": "баки, контейнеры",
      "außerdem": "кроме того",
      "plastiktüten": "пластиковые пакеты",
      "stoff": "ткань"
    }
  }
];

window.WRITING_DATA = [
  {
    title: "Письмо 1: Свободное время и спорт (ФИПИ №35)",
    sender: "Leon",
    prompt: "... Gestern war ich mit meiner Klasse im Sportzentrum. Wir haben Volleyball gespielt. Wie verbringst du deine Freizeit am liebsten? Welche Sportarten sind bei Jugendlichen in Russland populär? Machst du selbst Sport und warum? ..."
  },
  {
    title: "Письмо 2: Школьная жизнь и экзамены (ФИПИ №35)",
    sender: "Anna",
    prompt: "... Bald beginnen bei uns die Prüfungen und ich muss viel lernen. Welche Schulfächer findest du besonders wichtig? Wie bereitest du dich auf deine Prüfungen vor? Was möchtest du nach der 9. Klasse machen? ..."
  }
];
