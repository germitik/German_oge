window.GRAMMAR_DATA = window.GRAMMAR_DATA || [];
window.TRAPS_DATA = window.TRAPS_DATA || [];
window.WRITING_DATA = window.WRITING_DATA || [];

window.GRAMMAR_DATA.push({
  id: "deklination",
  name: "Склонение прилагательных и падежи",
  tasks: [
    { text: "Ich möchte mir ein ___ Fahrrad kaufen.", word: "NEU", answer: "neues", hint: "Akkusativ, ср. род (das Fahrrad), неопределённый артикль ein → окончание -es." },
    { text: "Wir wohnen in einer ___ Stadt.", word: "GROSS", answer: "großen", hint: "Dativ (где? in + Dat.), ж. род (die Stadt), артикль einer → окончание -en." },
    { text: "Der ___ Hund spielt im Garten.", word: "KLEIN", answer: "kleine", hint: "Nominativ, м. род (der Hund), определённый артикль der → слабое окончание -e." },
    { text: "Sie trägt heute ein ___ Kleid.", word: "SCHÖN", answer: "schönes", hint: "Akkusativ, ср. род (das Kleid), артикль ein → окончание -es." },
    { text: "Er hilft dem ___ Mann über die Straße.", word: "ALT", answer: "alten", hint: "Dativ (глагол helfen требует Dativ), артикль dem → окончание -en." },
    { text: "Meine Mutter trinkt gern ___ Tee.", word: "GRÜN", answer: "grünen", hint: "Akkusativ, м. род (der Tee), нулевой артикль → сильное окончание -en." },
    { text: "Auf dem Tisch liegt ein ___ Buch.", word: "INTERESSANT", answer: "interessantes", hint: "Nominativ, ср. род (das Buch), артикль ein → окончание -es." },
    { text: "Ich habe gestern meinen ___ Freund getroffen.", word: "GUT", answer: "guten", hint: "Akkusativ, м. род (der Freund), притяжательное местоимение meinen → -en." },
    { text: "Die ___ Kinder laufen schnell nach Hause.", word: "LUSTIG", answer: "lustigen", hint: "Nominativ, мн. число, определённый артикль die → окончание -en." },
    { text: "Wir fahren mit dem ___ Zug nach Berlin.", word: "SCHNELL", answer: "schnellen", hint: "Dativ (предлог mit + Dat.), артикль dem → окончание -en." },
    { text: "Das ist eine ___ Idee!", word: "TOLL", answer: "tolle", hint: "Nominativ, ж. род (die Idee), артикль eine → окончание -e." },
    { text: "Zum Frühstück esse ich ___ Brot mit Käse.", word: "FRISCH", answer: "frisches", hint: "Akkusativ, ср. род (das Brot), нулевой артикль → сильное окончание -es." },
    { text: "In unserem Park gibt es viele ___ Bäume.", word: "HOCH", answer: "hohe", hint: "Akkusativ, мн. число после viele → сильное окончание -e (высокий — hoch, в склонении c выпадает: hohe)." },
    { text: "Er schenkt seiner ___ Schwester Blumen.", word: "JUNG", answer: "jungen", hint: "Dativ (кому? seiner), ж. род → окончание -en." },
    { text: "Das ___ Wetter gefällt uns nicht.", word: "KALT", answer: "kalte", hint: "Nominativ, ср. род (das Wetter), определённый артикль das → -e." },
    { text: "Ich brauche einen ___ Stift für die Prüfung.", word: "BLAU", answer: "blauen", hint: "Akkusativ (brauchen + Akk.), м. род (der Stift), артикль einen → -en." },
    { text: "Die Schüler schreiben einen ___ Test.", word: "SCHWER", answer: "schweren", hint: "Akkusativ, м. род (der Test), артикль einen → -en." },
    { text: "Sie spricht mit der ___ Lehrerin.", word: "NETT", answer: "netten", hint: "Dativ (mit + Dat.), ж. род, артикль der → -en." },
    { text: "Im Sommer tragen wir ___ Kleidung.", word: "LEICHT", answer: "leichte", hint: "Akkusativ, ж. род (die Kleidung), нулевой артикль → сильное окончание -e." },
    { text: "Das Haus hat einen ___ Garten.", word: "WUNDERSCHÖN", answer: "wunderschönen", hint: "Akkusativ, м. род (der Garten), артикль einen → -en." },
    { text: "Alle ___ Schüler haben die Aufgabe gelöst.", word: "FLEISSIG", answer: "fleißigen", hint: "Nominativ, мн. число после alle (действует как определённый артикль) → -en." },
    { text: "Aus dem ___ Fenster sieht man das Meer.", word: "OFFEN", answer: "offenen", hint: "Dativ (aus + Dat.), ср. род, артикль dem → -en." },
    { text: "Er hat keine ___ Zeit für Computerspiele.", word: "FREI", answer: "freie", hint: "Akkusativ, ж. род (die Zeit), отрицание keine → -e." },
    { text: "Wir besuchen heute unsere ___ Großeltern.", word: "LIEB", answer: "lieben", hint: "Akkusativ, мн. число после unsere → -en." },
    { text: "Ein ___ Tag beginnt mit einem Lächeln.", word: "GUT", answer: "guter", hint: "Nominativ, м. род (der Tag), неопределённый артикль ein не показывает род → сильное -er." },
    { text: "Ich mag ___ Äpfel lieber als Birnen.", word: "ROT", answer: "rote", hint: "Akkusativ, мн. число, нулевой артикль → сильное окончание -e." },
    { text: "In dieser ___ Straße gibt es viele Cafés.", word: "RUHIG", answer: "ruhigen", hint: "Dativ (in + Dat.), ж. род, указательное местоимение dieser → -en." },
    { text: "Der Vater kauft seinem ___ Sohn ein Spielzeug.", word: "KLEIN", answer: "kleinen", hint: "Dativ, м. род, притяжательное местоимение seinem → -en." },
    { text: "Das ist das Foto meines ___ Bruders.", word: "ÄLTER", answer: "älteren", hint: "Genitiv (кого? meines), м. род → окончание -en." },
    { text: "Sie hat sich über das ___ Geschenk gefreut.", word: "TEUER", answer: "teure", hint: "Akkusativ, ср. род (das Geschenk), артикль das → -e (у teuer при добавлении окончания выпадает -e- перед r: teure)." }
  ]
});
(function expandTraps() {
  const newTraps = {
    trap_past: [
      { q: "Als ich gestern nach Hause ___, regnete es stark. (KOMMEN)", ans: "kam", hint: "Ловушка ФИПИ: Präteritum от сильного глагола kommen — kam (не kommte!)." },
      { q: "Früher ___ mein Opa sehr gern Bücher. (LESEN)", ans: "las", hint: "Сильный глагол lesen в Präteritum (3 л. ед.ч.) → las." },
      { q: "Wir ___ am Wochenende mit dem Zug nach München. (FAHREN)", ans: "fuhren", hint: "Сильный глагол fahren в Präteritum (wir) → fuhren." },
      { q: "Letztes Jahr ___ sie zwei Wochen in den Bergen. (VERBRINGEN)", ans: "verbrachte", hint: "Смешанный глагол verbringen в Präteritum → verbrachte." },
      { q: "Der Lehrer ___ die Aufgabe an die Tafel. (SCHREIBEN)", ans: "schrieb", hint: "Сильный глагол schreiben в Präteritum → schrieb (меняется корневая гласная ei → ie)." },
      { q: "Meine Schwester ___ mir bei den Hausaufgaben. (HELFEN)", ans: "half", hint: "Сильный глагол helfen в Präteritum (3 л. ед.ч.) → half." },
      { q: "Gestern ___ ich meinen Regenschirm im Bus. (VERGESSEN)", ans: "vergaß", hint: "Сильный глагол vergessen в Präteritum → vergaß (пишется с ß после долгой a)." },
      { q: "Die Kinder ___ im Park laut und fröhlich. (SINGEN)", ans: "sangen", hint: "Сильный глагол singen в Präteritum (множ. число) → sangen." },
      { q: "Er ___ die Antwort auf diese Frage leider nicht. (WISSEN)", ans: "wusste", hint: "Ловушка ФИПИ: смешанный глагол wissen в Präteritum → wusste." },
      { q: "Vor zwei Tagen ___ ich einen interessanten Film. (SEHEN)", ans: "sah", hint: "Сильный глагол sehen в Präteritum → sah (не sehte!)." },
      { q: "Im Sommer ___ wir jeden Tag im See. (SCHWIMMEN)", ans: "schwammen", hint: "Сильный глагол schwimmen в Präteritum (wir) → schwammen." }
    ],
    trap_passiv: [
      { q: "Das neue Museum ___ nächstes Jahr eröffnet. (WERDEN)", ans: "wird", hint: "Passiv Präsens (ед. число, das Museum): вспомогательный глагол werden → wird." },
      { q: "Diese Briefe ___ gestern von der Sekretärin geschrieben. (WERDEN)", ans: "wurden", hint: "Passiv Präteritum (множ. число, diese Briefe + вчера) → wurden." },
      { q: "In Deutschland ___ viel Brot gegessen. (WERDEN)", ans: "wird", hint: "Passiv Präsens (неисчисляемое viel Brot = ед.ч.) → wird." },
      { q: "Das Fenster ___ vor einer Stunde geöffnet. (WERDEN)", ans: "wurde", hint: "Passiv Präteritum (ед. число, das Fenster + час назад) → wurde." },
      { q: "Die Bücher ___ in der Bibliothek kostenlos ausgeliehen. (WERDEN)", ans: "werden", hint: "Passiv Präsens (множ. число, die Bücher) → werden." },
      { q: "Der Kuchen ___ von meiner Oma gebacken. (WERDEN)", ans: "wird", hint: "Passiv Präsens (ед. число, der Kuchen) → wird (не werdet!)." },
      { q: "Alle Tickets ___ schon vor dem Konzert verkauft. (WERDEN)", ans: "wurden", hint: "Passiv Präteritum (множ. число, alle Tickets) → wurden." },
      { q: "Hier ___ Deutsch und Englisch gesprochen. (WERDEN)", ans: "wird", hint: "Безличный Passiv с наречием hier требует форму 3-го лица ед. числа → wird." },
      { q: "Das Zimmer ___ jeden Tag sauber gemacht. (WERDEN)", ans: "wird", hint: "Passiv Präsens (ед. число, das Zimmer) → wird." },
      { q: "Wann ___ diese Schule gebaut? (WERDEN)", ans: "wurde", hint: "Школа уже построена (прошедшее время, ед. число) → wurde." },
      { q: "Die Gäste ___ herzlich vom Direktor begrüßt. (WERDEN)", ans: "wurden", hint: "Passiv Präteritum (множ. число, die Gäste) → wurden." },
      { q: "Im Winter ___ die Straßen oft gestreut. (WERDEN)", ans: "werden", hint: "Passiv Präsens (множ. число, die Straßen) → werden." }
    ],
    trap_conj: [
      { q: "Ich lerne Deutsch, ___ ich in Berlin studieren möchte. (WEIL / DENN)", ans: "weil", hint: "Глагол (möchte) стоит в самом конце придаточного предложения → нужен союз weil (после denn был бы прямой порядок слов)." },
      { q: "Er bleibt heute zu Hause, ___ er ist stark erkältet. (WEIL / DENN)", ans: "denn", hint: "Глагол (ist) стоит на 2-м месте (прямой порядок слов) → нужен сочинительный союз denn." },
      { q: "___ es regnet, gehen wir heute ins Kino. (WENN / ALS)", ans: "Wenn", hint: "Действие происходит в настоящем/будущем времени → союз Wenn (als используется только для однократных действий в прошлом)." },
      { q: "___ ich sieben Jahre alt war, kam ich in die Schule. (WENN / ALS)", ans: "Als", hint: "Однократное событие в прошлом (когда мне было 7 лет) → строго Als." },
      { q: "Sie fragt mich, ___ ich morgen Zeit habe. (OB / DASS)", ans: "ob", hint: "Косвенный вопрос без вопросительного слова («есть ли у меня время») → союз ob." },
      { q: "Ich weiß, ___ du diese Prüfung gut bestehst. (OB / DASS)", ans: "dass", hint: "Утверждение («я знаю, что ты сдашь») → союз dass." },
      { q: "___ er müde war, machte er alle Hausaufgaben. (OBWOHL / DESHALB)", ans: "Obwohl", hint: "Уступка («Хотя он устал...») + глагол в конце → союз Obwohl." },
      { q: "Es ist kalt, ___ ziehe ich meine warme Jacke an. (DESHALB / WEIL)", ans: "deshalb", hint: "Сразу после пропуска стоит глагол (ziehe) → наречие-союз deshalb (обратный порядок слов)." },
      { q: "Ich treibe viel Sport, ___ gesund zu bleiben. (UM / DAMIT)", ans: "um", hint: "Вторая часть — инфинитивный оборот с zu (zu bleiben) → конструкция um ... zu." },
      { q: "Wir beeilen uns, ___ wir den Zug nicht verpassen. (UM / DAMIT)", ans: "damit", hint: "Есть подлежащее (wir) и личный глагол в конце (verpassen) → союз damit." }
    ]
  };

  Object.keys(newTraps).forEach(id => {
    const topic = window.TRAPS_DATA.find(t => t.id === id);
    if (topic && Array.isArray(topic.tasks)) {
      topic.tasks.push(...newTraps[id]);
    }
  });
})();
window.WRITING_DATA.push(
  {
    title: "Письмо 8: Домашние животные",
    sender: "Lukas",
    intro: "Gestern waren wir im Tierheim und haben einen kleinen Hund mit nach Hause genommen. Er heißt Bello und ist sehr lustig!",
    questions: [
      "Magst du Tiere und hast du ein Haustier zu Hause?",
      "Welche Tiere sind in deinem Land besonders beliebt?",
      "Warum halten viele Menschen gern Haustiere?"
    ]
  },
  {
    title: "Письмо 9: Школьные предметы и экзамены",
    sender: "Anna",
    intro: "Nächste Woche schreiben wir eine wichtige Klassenarbeit in Mathematik. Ich lerne jetzt jeden Nachmittag sehr viel.",
    questions: [
      "Welche Schulfächer gefallen dir besonders gut und warum?",
      "Wie bereitest du dich normalerweise auf Prüfungen vor?",
      "Was machst du nach dem Unterricht, um dich zu erholen?"
    ]
  },
  {
    title: "Письмо 10: Путешествия и каникулы",
    sender: "Tim",
    intro: "In den Sommerferien fahre ich mit meinen Eltern ans Meer. Wir bleiben dort zwei Wochen und wollen viel schwimmen.",
    questions: [
      "Wohin reist du am liebsten in den Ferien?",
      "Mit welchem Verkehrsmittel fährst du gern und warum?",
      "Was nimmst du immer auf eine Reise mit?"
    ]
  },
  {
    title: "Письмо 11: Здоровый образ жизни и питание",
    sender: "Mia",
    intro: "Seit diesem Monat versuche ich, gesünder zu leben. Ich esse weniger Süßigkeiten und gehe dreimal pro Woche joggen.",
    questions: [
      "Was isst du normalerweise zum Frühstück?",
      "Warum ist Sport für Jugendliche wichtig?",
      "Was machst du, wenn du dich müde fühlst?"
    ]
  },
  {
    title: "Письмо 12: Выбор профессии",
    sender: "Jonas",
    intro: "In der Schule haben wir heute über unsere Zukunft gesprochen. Ich möchte später gern Programmierer werden.",
    questions: [
      "Welchen Beruf findest du interessant und warum?",
      "Was sagen deine Eltern zu deinen Zukunftsplänen?",
      "Welche Fremdsprachen braucht man deiner Meinung nach für eine gute Karriere?"
    ]
  },
  {
    title: "Письмо 13: Праздники и традиции",
    sender: "Sophie",
    intro: "Bald feiern wir Weihnachten! Meine Familie schmückt schon das Haus und wir backen zusammen leckere Plätzchen.",
    questions: [
      "Welches Fest feierst du besonders gern und wie?",
      "Welche Geschenke bekommst du am liebsten?",
      "Welche traditionellen Gerichte isst man in deinem Land an Feiertagen?"
    ]
  },
  {
    title: "Письмо 14: Экология и защита природы",
    sender: "Leon",
    intro: "Unsere Klasse hat am Samstag den Stadtpark aufgeräumt. Wir haben viel Müll gesammelt und neue Bäume gepflanzt.",
    questions: [
      "Was machst du persönlich für den Umweltschutz?",
      "Welche ökologischen Probleme gibt es in deiner Stadt?",
      "Warum ist es wichtig, Wasser und Strom zu sparen?"
    ]
  },
  {
    title: "Письмо 15: Интернет и гаджеты",
    sender: "Laura",
    intro: "Ohne mein Smartphone kann ich mir meinen Alltag kaum vorstellen. Ich nutze es zum Lernen, Chatten und Musikhören.",
    questions: [
      "Wie viel Zeit verbringst du täglich im Internet?",
      "Wofür nutzt du deinen Computer oder dein Smartphone am häufigsten?",
      "Welche Gefahren hat das Internet deiner Meinung nach?"
    ]
  },
  {
    title: "Письмо 16: Книги и чтение",
    sender: "Felix",
    intro: "Ich habe gestern einen spannenden Krimi zu Ende gelesen. Jetzt suche ich ein neues Buch für das Wochenende.",
    questions: [
      "Liest du gern Bücher und welche Genres magst du?",
      "Was liest du lieber: gedruckte Bücher oder E-Books?",
      "Welches Buch kannst du mir empfehlen?"
    ]
  },
  {
    title: "Письмо 17: Кино и театр",
    sender: "Hannah",
    intro: "Am Freitag gehe ich mit meinen Freunden ins Kino. Wir wollen eine neue Komödie sehen und danach Pizza essen.",
    questions: [
      "Gehst du oft ins Kino oder ins Theater?",
      "Welche Filme siehst du am liebsten?",
      "Siehst du Filme lieber im Kino oder zu Hause?"
    ]
  },
  {
    title: "Письмо 18: Помощь по дому",
    sender: "Max",
    intro: "Am Wochenende helfe ich immer meinen Eltern im Haushalt. Ich räume mein Zimmer auf und gehe manchmal einkaufen.",
    questions: [
      "Welche Pflichten hast du zu Hause?",
      "Was machst du im Haushalt gern und was nicht so gern?",
      "Warum sollten Kinder ihren Eltern im Haushalt helfen?"
    ]
  },
  {
    title: "Письмо 19: Изучение немецкого языка",
    sender: "Emma",
    intro: "Ich lerne jetzt Russisch in der Schule. Die Grammatik ist manchmal schwer, aber das Sprechen macht mir großen Spaß.",
    questions: [
      "Seit wann lernst du Deutsch und warum?",
      "Was fällt dir beim Deutschlernen leicht und was ist schwer?",
      "Wie übst du Deutsch außerhalb der Schule?"
    ]
  },
  {
    title: "Письмо 20: Одежда и мода",
    sender: "Clara",
    intro: "Gestern war ich im Einkaufszentrum und habe mir eine neue warme Jacke und bequeme Turnschuhe gekauft.",
    questions: [
      "Welche Kleidung trägst du im Alltag am liebsten?",
      "Ist Mode für dich wichtig und warum?",
      "Trägst du in der Schule eine Schuluniform oder normale Kleidung?"
    ]
  },
  {
    title: "Письмо 21: Дружба и общение",
    sender: "Paul",
    intro: "Mein bester Freund zieht leider nächsten Monat in eine andere Stadt. Zum Glück können wir jeden Tag telefonieren.",
    questions: [
      "Wie verbringst du die Zeit mit deinen Freunden?",
      "Welche Eigenschaften sind dir bei einem guten Freund besonders wichtig?",
      "Wie kann man neue Freunde kennenlernen?"
    ]
  },
  {
    title: "Письмо 22: Родной город и деревня",
    sender: "Nina",
    intro: "Ich wohne in einer kleinen Stadt in Süddeutschland. Hier ist es sehr ruhig und es gibt viel Natur.",
    questions: [
      "Wo wohnst du und was gefällt dir an deinem Wohnort besonders?",
      "Was kann man in deiner Stadt am Wochenende unternehmen?",
      "Wo möchtest du in Zukunft lieber leben: in einer Großstadt oder auf dem Land?"
    ]
  },
  {
    title: "Письмо 23: Музыка в нашей жизни",
    sender: "David",
    intro: "Ich spiele seit drei Jahren Gitarre in unserer Schulband. Nächsten Monat haben wir unser erstes großes Konzert.",
    questions: [
      "Welche Musik hörst du gern und wann?",
      "Spielst du ein Musikinstrument oder möchtest du eines lernen?",
      "Gehst du gern auf Konzerte?"
    ]
  },
  {
    title: "Письмо 24: Карманные деньги и покупки",
    sender: "Lea",
    intro: "Ich bekomme jeden Monat Taschengeld von meinen Eltern. Ich spare jetzt für ein neues Fahrrad.",
    questions: [
      "Bekommst du Taschengeld und wofür gibst du es aus?",
      "Sparst du Geld für größere Wünsche?",
      "Was kaufst du lieber online und was im normalen Geschäft?"
    ]
  }
);
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "praeteritum");
  if (!t) return;
  t.tasks.push(
    { text: "Als Kind ___ ich sehr gern Eis.", word: "ESSEN", answer: "aß", hint: "Сильный глагол essen в Präteritum (1 л. ед.ч.) → aß." },
    { text: "Gestern ___ wir im Café zwei Tassen Kaffee.", word: "TRINKEN", answer: "tranken", hint: "Сильный глагол trinken в Präteritum (wir) → tranken." },
    { text: "Der Sportler ___ gestern sehr schnell.", word: "LAUFEN", answer: "lief", hint: "Сильный глагол laufen в Präteritum (3 л. ед.ч.) → lief." },
    { text: "Meine Oma ___ mir einen warmen Pullover.", word: "STRICKEN", answer: "strickte", hint: "Слабый глагол stricken в Präteritum → strickte." },
    { text: "Am Sonntag ___ er bis zehn Uhr.", word: "SCHLAFEN", answer: "schlief", hint: "Сильный глагол schlafen в Präteritum (3 л. ед.ч.) → schlief." },
    { text: "Der Lehrer ___ uns die neuen Regeln.", word: "ERKLÄREN", answer: "erklärte", hint: "Слабый глагол erklären в Präteritum → erklärte." },
    { text: "Wir ___ gestern im Wald viele Pilze.", word: "FINDEN", answer: "fanden", hint: "Сильный глагол finden в Präteritum (wir) → fanden." },
    { text: "Sie ___ ihrem Bruder zum Geburtstag ein Buch.", word: "GEBEN", answer: "gab", hint: "Сильный глагол geben в Präteritum (3 л. ед.ч.) → gab." },
    { text: "Der Zug ___ pünktlich um acht Uhr ab.", word: "FAHREN", answer: "fuhr", hint: "Сильный глагол fahren в Präteritum (3 л. ед.ч.) → fuhr." },
    { text: "Ich ___ gestern meinen Schlüssel zu Hause.", word: "VERGESSEN", answer: "vergaß", hint: "Сильный глагол vergessen в Präteritum (1 л. ед.ч.) → vergaß." },
    { text: "Die Schüler ___ die Frage des Lehrers nicht.", word: "VERSTEHEN", answer: "verstanden", hint: "Сильный глагол verstehen в Präteritum (множ. число) → verstanden." },
    { text: "Er ___ früher in einer kleinen Stadt.", word: "WOHNEN", answer: "wohnte", hint: "Слабый глагол wohnen в Präteritum → wohnte." },
    { text: "Mein Vater ___ mir bei der Reparatur.", word: "HELFEN", answer: "half", hint: "Сильный глагол helfen в Präteritum (3 л. ед.ч.) → half." },
    { text: "Wir ___ den ganzen Abend über Politik.", word: "SPRECHEN", answer: "sprachen", hint: "Сильный глагол sprechen в Präteritum (wir) → sprachen." },
    { text: "Sie ___ gestern Abend ein schönes Lied.", word: "SINGEN", answer: "sang", hint: "Сильный глагол singen в Präteritum (3 л. ед.ч.) → sang." },
    { text: "Ich ___ die Antwort leider nicht.", word: "WISSEN", answer: "wusste", hint: "Смешанный глагол wissen в Präteritum (1 л. ед.ч.) → wusste." },
    { text: "Der Hund ___ laut, als der Postbote kam.", word: "BELLEN", answer: "bellte", hint: "Слабый глагол bellen в Präteritum → bellte." },
    { text: "Wir ___ im Sommer oft im See.", word: "SCHWIMMEN", answer: "schwammen", hint: "Сильный глагол schwimmen в Präteritum (wir) → schwammen." },
    { text: "Er ___ die Tür und ging ins Zimmer.", word: "SCHLIESSEN", answer: "schloss", hint: "Сильный глагол schließen в Präteritum → schloss." },
    { text: "Meine Mutter ___ gestern einen leckeren Kuchen.", word: "BACKEN", answer: "backte", hint: "Слабая форма глагола backen в Präteritum → backte." },
    { text: "Der Tourist ___ nach dem Weg zum Bahnhof.", word: "FRAGEN", answer: "fragte", hint: "Слабый глагол fragen в Präteritum → fragte." },
    { text: "Ich ___ gestern einen langen Brief an meine Tante.", word: "SCHREIBEN", answer: "schrieb", hint: "Сильный глагол schreiben в Präteritum → schrieb." },
    { text: "Die Kinder ___ im Garten unter dem Baum.", word: "SITZEN", answer: "saßen", hint: "Сильный глагол sitzen в Präteritum (множ. число) → saßen." },
    { text: "Das Konzert ___ um neunzehn Uhr.", word: "BEGINNEN", answer: "begann", hint: "Сильный глагол beginnen в Präteritum (3 л. ед.ч.) → begann." },
    { text: "Er ___ seine Jacke und verließ das Haus.", word: "NEHMEN", answer: "nahm", hint: "Сильный глагол nehmen в Präteritum (3 л. ед.ч.) → nahm." },
    { text: "Wir ___ gestern Abend im Theater.", word: "SEIN", answer: "waren", hint: "Глагол sein в Präteritum (wir) → waren." },
    { text: "Er ___ als Kind einen kleinen Hund.", word: "HABEN", answer: "hatte", hint: "Глагол haben в Präteritum (3 л. ед.ч.) → hatte." },
    { text: "Der Brief ___ gestern aus Deutschland.", word: "KOMMEN", answer: "kam", hint: "Сильный глагол kommen в Präteritum → kam." },
    { text: "Ich ___ das Buch an einem Wochenende.", word: "LESEN", answer: "las", hint: "Сильный глагол lesen в Präteritum → las." },
    { text: "Der Bus ___ an der Haltestelle.", word: "HALTEN", answer: "hielt", hint: "Сильный глагол halten в Präteritum → hielt." }
  );
})();
(function() {
  const add = (id, list) => {
    const t = window.GRAMMAR_DATA.find(x => x.id === id);
    if (t) t.tasks.push(...list);
  };

  add("praeteritum", [
    { text: "Sie ___ uns ihre neuen Urlaubsfotos.", word: "ZEIGEN", answer: "zeigte", hint: "Слабый глагол zeigen в Präteritum → zeigte." },
    { text: "Wir ___ den ganzen Tag im Park spazieren.", word: "GEHEN", answer: "gingen", hint: "Сильный глагол gehen в Präteritum (wir) → gingen." },
    { text: "Er ___ seinem Freund das Fahrrad.", word: "LEIHEN", answer: "lieh", hint: "Сильный глагол leihen в Präteritum → lieh." },
    { text: "Die Sonne ___ gestern den ganzen Tag.", word: "SCHEINEN", answer: "schien", hint: "Сильный глагол scheinen в Präteritum → schien." },
    { text: "Ich ___ gestern früh ins Bett.", word: "GEHEN", answer: "ging", hint: "Сильный глагол gehen в Präteritum (1 л. ед.ч.) → ging." },
    { text: "Der Junge ___ vor Freude laut.", word: "RUFEN", answer: "rief", hint: "Сильный глагол rufen в Präteritum → rief." },
    { text: "Wir ___ früher oft unsere Großeltern.", word: "BESUCHEN", answer: "besuchten", hint: "Слабый глагол besuchen в Präteritum (wir) → besuchten." },
    { text: "Sie ___ das Fenster weit auf.", word: "MACHEN", answer: "machte", hint: "Слабый глагол machen в Präteritum → machte." },
    { text: "Der Arzt ___ dem Patienten gute Ratschläge.", word: "GEBEN", answer: "gab", hint: "Сильный глагол geben в Präteritum → gab." },
    { text: "Ich ___ diesen Film schon zweimal.", word: "SEHEN", answer: "sah", hint: "Сильный глагол sehen в Präteritum → sah." },
    { text: "Die Gäste ___ pünktlich um sechs Uhr.", word: "KOMMEN", answer: "kamen", hint: "Сильный глагол kommen в Präteritum (множ. число) → kamen." },
    { text: "Er ___ das Glas auf den Tisch.", word: "STELLEN", answer: "stellte", hint: "Слабый глагол stellen в Präteritum → stellte." },
    { text: "Das Buch ___ auf dem Schreibtisch.", word: "LIEGEN", answer: "lag", hint: "Сильный глагол liegen в Präteritum → lag." },
    { text: "Der Lehrer ___ vor der Tafel.", word: "STEHEN", answer: "stand", hint: "Сильный глагол stehen в Präteritum → stand." },
    { text: "Wir ___ im Urlaub viel Musik.", word: "HÖREN", answer: "hörten", hint: "Слабый глагол hören в Präteritum (wir) → hörten." },
    { text: "Sie ___ mir eine interessante Geschichte.", word: "ERZÄHLEN", answer: "erzählte", hint: "Слабый глагол erzählen в Präteritum → erzählte." },
    { text: "Ich ___ den ganzen Nachmittag zu Hause.", word: "BLEIBEN", answer: "blieb", hint: "Сильный глагол bleiben в Präteritum → blieb." },
    { text: "Er ___ die Prüfung ohne Probleme.", word: "BESTEHEN", answer: "bestand", hint: "Сильный глагол bestehen в Präteritum → bestand." },
    { text: "Mein Bruder ___ mir ein Geschenk mit.", word: "BRINGEN", answer: "brachte", hint: "Смешанный глагол bringen в Präteritum → brachte." },
    { text: "Wir ___ im Sommer eine lange Reise.", word: "MACHEN", answer: "machten", hint: "Слабый глагол machen в Präteritum (wir) → machten." }
  ]);

  add("perfekt", [
    { text: "Wir haben gestern eine interessante Stadt ___.", word: "BESUCHEN", answer: "besucht", hint: "Неотделяемая приставка be- → без ge-: besucht." },
    { text: "Er hat das neue Buch schon zu Ende ___.", word: "LESEN", answer: "gelesen", hint: "Сильный глагол lesen → Partizip II: gelesen." },
    { text: "Meine Mutter hat eine leckere Suppe ___.", word: "KOCHEN", answer: "gekocht", hint: "Слабый глагол kochen → gekocht." },
    { text: "Hast du gestern deine Hausaufgaben ___?", word: "MACHEN", answer: "gemacht", hint: "Слабый глагол machen → gemacht." },
    { text: "Wir sind im Sommer ans Meer ___.", word: "FAHREN", answer: "gefahren", hint: "Сильный глагол fahren (с sein) → gefahren." },
    { text: "Der Zug ist vor fünf Minuten ___.", word: "ABFAHREN", answer: "abgefahren", hint: "Отделяемая приставка ab- → ge- в середине: abgefahren." },
    { text: "Ich habe heute Morgen einen Apfel ___.", word: "ESSEN", answer: "gegessen", hint: "Неправильный глагол essen → gegessen." },
    { text: "Sie hat mir eine lange E-Mail ___.", word: "SCHREIBEN", answer: "geschrieben", hint: "Сильный глагол schreiben → geschrieben." },
    { text: "Wir haben im Café Apfelsaft ___.", word: "TRINKEN", answer: "getrunken", hint: "Сильный глагол trinken → getrunken." },
    { text: "Mein Freund hat sein Handy im Bus ___.", word: "VERGESSEN", answer: "vergessen", hint: "Неотделяемая приставка ver- → без ge-: vergessen." }
  ]);
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "perfekt");
  if (!t) return;
  t.tasks.push(
    { text: "Die Kinder sind schnell nach Hause ___.", word: "LAUFEN", answer: "gelaufen", hint: "Сильный глагол laufen → gelaufen." },
    { text: "Er hat die ganze Nacht gut ___.", word: "SCHLAFEN", answer: "geschlafen", hint: "Сильный глагол schlafen → geschlafen." },
    { text: "Ich habe meine Oma am Bahnhof ___.", word: "ABHOLEN", answer: "abgeholt", hint: "Отделяемая приставка ab- → abgeholt." },
    { text: "Wir haben gestern einen tollen Film ___.", word: "SEHEN", answer: "gesehen", hint: "Сильный глагол sehen → gesehen." },
    { text: "Sie hat das Lied sehr schön ___.", word: "SINGEN", answer: "gesungen", hint: "Сильный глагол singen → gesungen." },
    { text: "Der Lehrer hat die Aufgabe gut ___.", word: "ERKLÄREN", answer: "erklärt", hint: "Неотделяемая приставка er- → без ge-: erklärt." },
    { text: "Ich bin gestern um zehn Uhr ___.", word: "EINSCHLAFEN", answer: "eingeschlafen", hint: "Отделяемая приставка ein- + сильный глагол → eingeschlafen." },
    { text: "Er hat mir bei der Arbeit ___.", word: "HELFEN", answer: "geholfen", hint: "Сильный глагол helfen → geholfen." },
    { text: "Wir haben viele Fotos im Urlaub ___.", word: "FOTOGRAFIEREN", answer: "fotografiert", hint: "Глаголы на -ieren не имеют приставки ge-: fotografiert." },
    { text: "Hast du die neue Regel ___?", word: "VERSTEHEN", answer: "verstanden", hint: "Неотделяемая приставка ver- + сильный глагол → verstanden." },
    { text: "Sie ist gestern nach Berlin ___.", word: "FLIEGEN", answer: "geflogen", hint: "Сильный глагол fliegen → geflogen." },
    { text: "Ich habe den Schlüssel auf dem Tisch ___.", word: "FINDEN", answer: "gefunden", hint: "Сильный глагол finden → gefunden." },
    { text: "Mein Vater hat das Auto ___.", word: "REPARIEREN", answer: "repariert", hint: "Глагол на -ieren → без ge-: repariert." },
    { text: "Wir sind lange im Park ___.", word: "BLEIBEN", answer: "geblieben", hint: "Сильный глагол bleiben → geblieben." },
    { text: "Er hat mir ein interessantes Buch ___.", word: "GEBEN", answer: "gegeben", hint: "Сильный глагол geben → gegeben." },
    { text: "Ich habe heute schon drei Stunden Deutsch ___.", word: "LERNEN", answer: "gelernt", hint: "Слабый глагол lernen → gelernt." },
    { text: "Mein Bruder hat sein Zimmer ___.", word: "AUFRÄUMEN", answer: "aufgeräumt", hint: "Отделяемая приставка auf- → aufgeräumt." },
    { text: "Wir haben im Sommer viel im See ___.", word: "SCHWIMMEN", answer: "geschwommen", hint: "Сильный глагол schwimmen → geschwommen." },
    { text: "Sie hat die Tür leise ___.", word: "SCHLIESSEN", answer: "geschlossen", hint: "Сильный глагол schließen → geschlossen." },
    { text: "Hast du deinen Regenschirm ___?", word: "MITBRINGEN", answer: "mitgebracht", hint: "Отделяемая приставка mit- + смешанный глагол → mitgebracht." },
    { text: "Der Unterricht hat pünktlich um acht Uhr ___.", word: "BEGINNEN", answer: "begonnen", hint: "Неотделяемая приставка be- + сильный глагол → begonnen." },
    { text: "Ich habe meinen Freund gestern im Zentrum ___.", word: "TREFFEN", answer: "getroffen", hint: "Сильный глагол treffen → getroffen." },
    { text: "Sie hat mir eine Postkarte aus Wien ___.", word: "SCHICKEN", answer: "geschickt", hint: "Слабый глагол schicken → geschickt." },
    { text: "Wir sind gestern sehr früh ___.", word: "AUFSTEHEN", answer: "aufgestanden", hint: "Отделяемая приставка auf- + сильный глагол → aufgestanden." },
    { text: "Er hat das Fenster weit ___.", word: "ÖFFNEN", answer: "geöffnet", hint: "Основа на -n → окончание -et: geöffnet." },
    { text: "Ich habe leider seine Telefonnummer ___.", word: "VERLIEREN", answer: "verloren", hint: "Неотделяемая приставка ver- → verloren." },
    { text: "Meine Schwester hat einen Kuchen ___.", word: "BACKEN", answer: "gebacken", hint: "Сильное причастие от backen → gebacken." },
    { text: "Wir haben uns über das Geschenk sehr ___.", word: "FREUEN", answer: "gefreut", hint: "Слабый глагол freuen → gefreut." },
    { text: "Der Sportler hat den Wettbewerb ___.", word: "GEWINNEN", answer: "gewonnen", hint: "Неотделяемая приставка ge- уже в основе → gewonnen." },
    { text: "Ich bin noch nie in Deutschland ___.", word: "SEIN", answer: "gewesen", hint: "Partizip II от глагола sein → gewesen." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "passiv");
  if (!t) return;
  t.tasks.push(
    { text: "In diesem Geschäft ___ frisches Obst verkauft.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, frisches Obst) → wird." },
    { text: "Die Aufgaben ___ von den Schülern schnell gelöst.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, die Aufgaben) → werden." },
    { text: "Das alte Schloss ___ im 17. Jahrhundert gebaut.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (в XVII веке, ед. число) → wurde." },
    { text: "Gestern ___ in unserer Straße ein neues Café eröffnet.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (вчера, ед. число) → wurde." },
    { text: "In der Bibliothek ___ viele interessante Bücher gelesen.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, viele Bücher) → werden." },
    { text: "Der Tisch ___ vor dem Abendessen gedeckt.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, der Tisch) → wird." },
    { text: "Die E-Mails ___ gestern Abend beantwortet.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (вчера вечером, множ. число) → wurden." },
    { text: "In Deutschland ___ viel Kaffee getrunken.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (неисчисляемое viel Kaffee = ед.ч.) → wird." },
    { text: "Das Auto ___ in der Werkstatt repariert.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, das Auto) → wird." },
    { text: "Alle Fenster ___ vor dem Regen geschlossen.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (множ. число, alle Fenster) → wurden." },
    { text: "Der Brief ___ morgen mit der Post geschickt.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, der Brief) → wird." },
    { text: "In unserer Schule ___ zwei Fremdsprachen unterrichtet.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, zwei Fremdsprachen) → werden." },
    { text: "Diese Kirche ___ vor dreihundert Jahren zerstört.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (300 лет назад, ед. число) → wurde." },
    { text: "Die Blumen ___ jeden Morgen gegossen.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, die Blumen) → werden." },
    { text: "Der Text ___ von den Schülern ins Russische übersetzt.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, der Text) → wird." },
    { text: "Letzte Woche ___ viele Bäume im Park gepflanzt.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (на прошлой неделе, множ. число) → wurden." },
    { text: "Das Mittagessen ___ um dreizehn Uhr serviert.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, das Mittagessen) → wird." },
    { text: "Die Fahrkarten ___ am Automaten gekauft.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, die Fahrkarten) → werden." },
    { text: "Das Bild ___ von einem berühmten Maler gemalt.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (ед. число, das Bild) → wurde." },
    { text: "Hier ___ oft klassische Musik gehört.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (неисчисляемое Musik = ед.ч.) → wird." },
    { text: "Die Regeln ___ vom Lehrer noch einmal erklärt.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (множ. число, die Regeln) → wurden." },
    { text: "In diesem Werk ___ moderne Autos produziert.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, moderne Autos) → werden." },
    { text: "Das Paket ___ gestern pünktlich geliefert.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (вчера, ед. число) → wurde." },
    { text: "Im Winter ___ die Wege im Park geräumt.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, die Wege) → werden." },
    { text: "Dieser Roman ___ in viele Sprachen übersetzt.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (ед. число, dieser Roman) → wurde." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "passiv");
  if (!t) return;
  t.tasks.push(
    { text: "Die Zimmer im Hotel ___ jeden Tag geputzt.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, die Zimmer) → werden." },
    { text: "Der Kuchen ___ von meiner Oma gebacken.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, der Kuchen) → wird." },
    { text: "Gestern ___ im Stadion ein spannendes Spiel gezeigt.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (вчера, ед. число) → wurde." },
    { text: "Die Schüler ___ vom Direktor für ihre Erfolge gelobt.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (множ. число, die Schüler) → wurden." },
    { text: "Im Sommer ___ hier viel Eis gegessen.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (неисчисляемое viel Eis = ед.ч.) → wird." },
    { text: "Die Zeitung ___ jeden Morgen von meinem Opa gelesen.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, die Zeitung) → wird." },
    { text: "Vor zwei Jahren ___ hier eine neue Brücke gebaut.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (2 года назад, ед. число) → wurde." },
    { text: "In dieser Fabrik ___ leckere Schokolade hergestellt.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (неисчисляемое Schokolade = ед.ч.) → wird." },
    { text: "Alle Fragen ___ vom Experten ausführlich beantwortet.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (множ. число, alle Fragen) → wurden." },
    { text: "Das Museum ___ montags geschlossen.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (регулярно по понедельникам, ед. число) → wird." },
    { text: "Die Einladungen ___ schon letzte Woche verschickt.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (на прошлой неделе, множ. число) → wurden." },
    { text: "In der Mensa ___ mittags warmes Essen ausgegeben.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, warmes Essen) → wird." },
    { text: "Die alten Häuser im Zentrum ___ schön renoviert.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (множ. число, die alten Häuser) → wurden." },
    { text: "Hier ___ keine Haustiere erlaubt.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, keine Haustiere) → werden." },
    { text: "Der Fehler ___ sofort vom Programm korrigiert.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (ед. число, der Fehler) → wurde." },
    { text: "In vielen Ländern ___ Englisch als Fremdsprache gelernt.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, Englisch) → wird." },
    { text: "Gestern ___ im Kino ein neuer Film gezeigt.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (вчера, ед. число) → wurde." },
    { text: "Die Geschenke ___ unter den Weihnachtsbaum gelegt.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, die Geschenke) → werden." },
    { text: "Das Licht ___ abends um zehn Uhr ausgemacht.", word: "WERDEN", answer: "wird", hint: "Passiv Präsens (ед. число, das Licht) → wird." },
    { text: "Die Bücher ___ pünktlich in die Bibliothek zurückgebracht.", word: "WERDEN", answer: "wurden", hint: "Passiv Präteritum (множ. число, die Bücher) → wurden." },
    { text: "Im Herbst ___ in den Gärten Äpfel geerntet.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, Äpfel) → werden." },
    { text: "Der Vertrag ___ gestern von beiden Seiten unterschrieben.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (вчера, ед. число) → wurde." },
    { text: "In diesem Restaurant ___ nur frische Produkte verwendet.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, frische Produkte) → werden." },
    { text: "Die Tür ___ von innen abgeschlossen.", word: "WERDEN", answer: "wurde", hint: "Passiv Präteritum (ед. число, die Tür) → wurde." },
    { text: "Am Wochenende ___ im Park oft Konzerte organisiert.", word: "WERDEN", answer: "werden", hint: "Passiv Präsens (множ. число, Konzerte) → werden." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "adjektive");
  if (!t) return;
  t.tasks.push(
    { text: "Mein Bruder ist zwei Jahre ___ als ich.", word: "ALT", answer: "älter", hint: "Односложное прилагательное alt в Komparativ получает умлаут → älter." },
    { text: "Im Winter sind die Nächte ___ als im Sommer.", word: "LANG", answer: "länger", hint: "Односложное прилагательное lang в Komparativ → länger." },
    { text: "Welcher Fluss ist der ___ in Europa?", word: "LANG", answer: "längste", hint: "Превосходная степень (Superlativ) после артикля der → längste." },
    { text: "Dieser Test war viel ___ als der letzte.", word: "LEICHT", answer: "leichter", hint: "Сравнительная степень (есть als) → leichter." },
    { text: "Heute scheint die Sonne ___ als gestern.", word: "HELL", answer: "heller", hint: "Сравнительная степень → heller." },
    { text: "Ich trinke am ___ grünen Tee ohne Zucker.", word: "GERN", answer: "liebsten", hint: "Исключение: gern – lieber – am liebsten." },
    { text: "Mein Freund läuft ___ als ich.", word: "SCHNELL", answer: "schneller", hint: "Сравнительная степень → schneller." },
    { text: "Das ist das ___ Buch, das ich je gelesen habe.", word: "SPANNEND", answer: "spannendste", hint: "Превосходная степень после артикля das → spannendste." },
    { text: "Im Juli ist es bei uns am ___.", word: "HEISS", answer: "heißesten", hint: "Основа на -ß в Superlativ с am получает -esten → heißesten." },
    { text: "Ein Auto ist ___ als ein Fahrrad.", word: "TEUER", answer: "teurer", hint: "У teuer при добавлении -er выпадает -e- перед r → teurer." },
    { text: "Sie spricht Deutsch ___ als ihr Bruder.", word: "GUT", answer: "besser", hint: "Исключение: gut – besser – am besten." },
    { text: "Der Mount Everest ist der ___ Berg der Welt.", word: "HOCH", answer: "höchste", hint: "Исключение: hoch – höher – der höchste." },
    { text: "In der Stadt gibt es ___ Autos als auf dem Land.", word: "VIEL", answer: "mehr", hint: "Исключение: viel – mehr – am meisten." },
    { text: "Welches Fach findest du am ___?", word: "INTERESSANT", answer: "interessantesten", hint: "Основа на -t в Superlativ с am получает -esten → interessantesten." },
    { text: "Mein Zimmer ist ___ als das Zimmer meiner Schwester.", word: "GROSS", answer: "größer", hint: "Односложное прилагательное groß в Komparativ → größer." },
    { text: "Der Pazifik ist der ___ Ozean auf der Erde.", word: "GROSS", answer: "größte", hint: "Исключение в Superlativ (без лишней s): der größte." },
    { text: "Im Herbst ist das Wetter oft ___ als im Frühling.", word: "SCHLECHT", answer: "schlechter", hint: "Сравнительная степень от schlecht → schlechter." },
    { text: "Er wohnt ___ an der Schule als ich.", word: "NAH", answer: "näher", hint: "Исключение: nah – näher – am nächsten." },
    { text: "Meine Oma kocht am ___!", word: "GUT", answer: "besten", hint: "Исключение: gut – besser – am besten." },
    { text: "Dieser Weg durch den Wald ist ___ als die Straße.", word: "KURZ", answer: "kürzer", hint: "Односложное прилагательное kurz в Komparativ → kürzer." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "adjektive");
  if (!t) return;
  t.tasks.push(
    { text: "Der Februar ist der ___ Monat des Jahres.", word: "KURZ", answer: "kürzeste", hint: "Основа на -z в Superlativ получает -este → kürzeste." },
    { text: "Im Sommer essen wir ___ Eis als im Winter.", word: "VIEL", answer: "mehr", hint: "Исключение: viel – mehr – am meisten." },
    { text: "Wer hat in der Klasse die ___ Punkte bekommen?", word: "VIEL", answer: "meisten", hint: "Исключение: viel – mehr – die meisten." },
    { text: "Dieses Kleid ist ___ als das blaue.", word: "SCHÖN", answer: "schöner", hint: "Сравнительная степень → schöner." },
    { text: "Der Zug fährt ___ als der Bus.", word: "SCHNELL", answer: "schneller", hint: "Сравнительная степень → schneller." },
    { text: "Das war der ___ Tag in meinem Leben!", word: "GLÜCKLICH", answer: "glücklichste", hint: "Превосходная степень после der → glücklichste." },
    { text: "Ein Elefant ist viel ___ als ein Löwe.", word: "SCHWER", answer: "schwerer", hint: "Сравнительная степень → schwerer." },
    { text: "Im Januar ist es bei uns am ___.", word: "KALT", answer: "kältesten", hint: "Основа на -t + умлаут в Superlativ → kältesten." },
    { text: "Ich lese Bücher ___ als Zeitungen.", word: "GERN", answer: "lieber", hint: "Исключение: gern – lieber – am liebsten." },
    { text: "Dieser Berg ist ___ als der andere.", word: "HOCH", answer: "höher", hint: "Исключение: hoch – höher (выпадает c) → höher." },
    { text: "Meine Tasche ist ___ als deine.", word: "LEICHT", answer: "leichter", hint: "Сравнительная степень → leichter." },
    { text: "Das Restaurant hat die ___ Pizza in der ganzen Stadt.", word: "GUT", answer: "beste", hint: "Исключение: gut – besser – die beste." },
    { text: "Im Dorf ist die Luft ___ als in der Großstadt.", word: "SAUBER", answer: "sauberer", hint: "Сравнительная степень от sauber → sauberer." },
    { text: "Der Nil ist einer der ___ Flüsse der Welt.", word: "LANG", answer: "längsten", hint: "Превосходная степень во множественном числе (der ... Flüsse) → längsten." },
    { text: "Heute fühle ich mich ___ als gestern.", word: "STARK", answer: "stärker", hint: "Односложное прилагательное stark получает умлаут → stärker." },
    { text: "Diese Aufgabe ist die ___ in der Übung.", word: "SCHWER", answer: "schwerste", hint: "Превосходная степень после артикля die → schwerste." },
    { text: "Der Gepard ist das ___ Landtier der Welt.", word: "SCHNELL", answer: "schnellste", hint: "Превосходная степень после артикля das → schnellste." },
    { text: "Meine kleine Schwester ist ___ als mein Bruder.", word: "JUNG", answer: "jünger", hint: "Односложное прилагательное jung получает умлаут → jünger." },
    { text: "Er ist der ___ Schüler in unserer Gruppe.", word: "FLEISSIG", answer: "fleißigste", hint: "Превосходная степень после der → fleißigste." },
    { text: "Im Frühling werden die Tage wieder ___.", word: "WARM", answer: "wärmer", hint: "Односложное прилагательное warm получает умлаут → wärmer." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "plural");
  if (!t) return;
  t.tasks.push(
    { text: "Auf dem Tisch liegen drei neue ___.", word: "HEFT", answer: "Hefte", hint: "Ср. род (das Heft) → окончание -e: Hefte." },
    { text: "In unserer Stadt gibt es viele grüne ___.", word: "PARK", answer: "Parks", hint: "Заимствованное слово (der Park) → окончание -s: Parks." },
    { text: "Meine Oma hat im Garten schöne ___ gepflanzt.", word: "BLUME", answer: "Blumen", hint: "Ж. род на -e (die Blume) → окончание -n: Blumen." },
    { text: "Im Zoo leben zwei große ___.", word: "ELEFANT", answer: "Elefanten", hint: "Слабое склонение м. рода (der Elefant) → -en: Elefanten." },
    { text: "Auf dem Bahnhof warten viele ___ auf den Zug.", word: "MENSCH", answer: "Menschen", hint: "Слабое склонение м. рода (der Mensch) → -en: Menschen." },
    { text: "Ich habe heute zwei interessante ___ gelesen.", word: "ZEITUNG", answer: "Zeitungen", hint: "Существительное на -ung (die Zeitung) → -en: Zeitungen." },
    { text: "In diesem Haus gibt es zwanzig ___.", word: "WOHNUNG", answer: "Wohnungen", hint: "Существительное на -ung (die Wohnung) → -en: Wohnungen." },
    { text: "Die ___ spielen nach der Schule Fußball.", word: "JUNGE", answer: "Jungen", hint: "М. род на -e (der Junge) → окончание -n: Jungen." },
    { text: "Auf dem Bauernhof leben Kühe, Schweine und ___.", word: "PFERD", answer: "Pferde", hint: "Ср. род (das Pferd) → окончание -e: Pferde." },
    { text: "In meiner Tasche sind vier bunte ___.", word: "STIFT", answer: "Stifte", hint: "М. род (der Stift) → окончание -e: Stifte." },
    { text: "Im Herbst sind die ___ im Wald sehr bunt.", word: "BAUM", answer: "Bäume", hint: "М. род (der Baum) → умлаут + -e: Bäume." },
    { text: "Unsere ___ kommen am Sonntag zu Besuch.", word: "FREUNDIN", answer: "Freundinnen", hint: "Ж. род на -in удваивает n → Freundinnen." },
    { text: "In dieser Klasse lernen fünfzehn ___.", word: "LEHRERIN", answer: "Lehrerinnen", hint: "Ж. род на -in → Lehrerinnen." },
    { text: "Auf dem Markt kaufen wir frische ___.", word: "TOMATE", answer: "Tomaten", hint: "Ж. род на -e (die Tomate) → -n: Tomaten." },
    { text: "Zum Frühstück esse ich gern zwei ___.", word: "BRÖTCHEN", answer: "Brötchen", hint: "Существительные на -chen не меняются во мн. числе → Brötchen." },
    { text: "In der Küche stehen vier ___ um den Tisch.", word: "STUHL", answer: "Stühle", hint: "М. род (der Stuhl) → умлаут + -e: Stühle." },
    { text: "Im Zimmer hängen zwei große ___.", word: "FENSTER", answer: "Fenster", hint: "Ср. род на -er (das Fenster) не меняется → Fenster." },
    { text: "Ich muss noch viele neue ___ lernen.", word: "WORT", answer: "Wörter", hint: "Отдельные слова (das Wort) → умлаут + -er: Wörter." },
    { text: "In diesem Land gibt es viele hohe ___.", word: "BERG", answer: "Berge", hint: "М. род (der Berg) → окончание -e: Berge." },
    { text: "Alle ___ müssen pünktlich zum Unterricht kommen.", word: "STUDENT", answer: "Studenten", hint: "Слабое склонение м. рода (der Student) → -en: Studenten." },
    { text: "Auf dem Fluss schwimmen weiße ___.", word: "SCHIFF", answer: "Schiffe", hint: "Ср. род (das Schiff) → окончание -e: Schiffe." },
    { text: "Im Sommer tragen wir leichte ___.", word: "SCHUH", answer: "Schuhe", hint: "М. род (der Schuh) → окончание -e: Schuhe." },
    { text: "In der Bibliothek stehen viele alte ___.", word: "REGAL", answer: "Regale", hint: "Ср. род (das Regal) → окончание -e: Regale." },
    { text: "Meine ___ wohnen in einer anderen Stadt.", word: "ONKEL", answer: "Onkel", hint: "М. род на -el (der Onkel) не меняется → Onkel." },
    { text: "Im Winter tragen wir warme ___.", word: "MANTEL", answer: "Mäntel", hint: "М. род на -el с умлаутом (der Mantel) → Mäntel." },
    { text: "In diesem Geschäft verkauft man moderne ___.", word: "HANDY", answer: "Handys", hint: "Слово на -y (das Handy) → окончание -s: Handys." },
    { text: "Auf dem Foto sieht man glückliche ___.", word: "GESICHT", answer: "Gesichter", hint: "Ср. род (das Gesicht) → окончание -er: Gesichter." },
    { text: "In Deutschland gibt es sechzehn ___.", word: "LAND", answer: "Länder", hint: "Ср. род (das Land) → умлаут + -er: Länder." },
    { text: "Wir haben im Urlaub viele neue ___ kennengelernt.", word: "LEUTE", answer: "Leute", hint: "Слово употребляется только во мн. числе → Leute." },
    { text: "Die ___ auf der Straße sind heute sehr voll.", word: "ZUG", answer: "Züge", hint: "М. род (der Zug) → умлаут + -e: Züge." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "pronomen");
  if (!t) return;
  t.tasks.push(
    { text: "Kannst du ___ bitte das Salz geben?", word: "ICH", answer: "mir", hint: "Dativ от ich (кому?) → mir." },
    { text: "Ich rufe ___ heute Abend an.", word: "DU", answer: "dich", hint: "Akkusativ от du (кого? anrufen + Akk.) → dich." },
    { text: "Wir besuchen ___ Freunde am Wochenende.", word: "WIR", answer: "unsere", hint: "Притяжательное местоимение от wir (множ. число, Akk.) → unsere." },
    { text: "Der Lehrer gibt ___ gute Tipps für die Prüfung.", word: "WIR", answer: "uns", hint: "Dativ от wir (кому?) → uns." },
    { text: "Er wäscht ___ morgens mit kaltem Wasser.", word: "ER (себя)", answer: "sich", hint: "Возвратное местоимение в 3-м лице → sich." },
    { text: "Ich freue ___ sehr auf die Sommerferien.", word: "ICH (себя)", answer: "mich", hint: "Возвратное местоимение для ich (Akk.) → mich." },
    { text: "Interessierst du ___ für Geschichte?", word: "DU (себя)", answer: "dich", hint: "Возвратное местоимение для du (Akk.) → dich." },
    { text: "Sie hat ___ Buch auf dem Tisch vergessen.", word: "SIE (она)", answer: "ihr", hint: "Притяжательное местоимение от sie (она), ср. род (das Buch) → ihr." },
    { text: "Wir treffen ___ morgen vor dem Kino.", word: "WIR (себя)", answer: "uns", hint: "Возвратное местоимение для wir → uns." },
    { text: "Wie gefällt ___ mein neues Kleid?", word: "DU", answer: "dir", hint: "Глагол gefallen требует Dativ (кому? от du) → dir." },
    { text: "Ich kenne ___ schon seit fünf Jahren.", word: "ER", answer: "ihn", hint: "Akkusativ от er (кого? kennen + Akk.) → ihn." },
    { text: "Die Kinder ziehen ___ schnell an.", word: "SIE (они, себя)", answer: "sich", hint: "Возвратное местоимение для sie (они) → sich." },
    { text: "Habt ihr ___ Hausaufgaben schon gemacht?", word: "IHR", answer: "eure", hint: "Притяжательное местоимение от ihr (вы), множ. число → eure." },
    { text: "Mein Vater fährt mit ___ Auto zur Arbeit.", word: "ER", answer: "seinem", hint: "Dativ (mit + Dat.), ср. род (das Auto), притяж. мест. от er → seinem." },
    { text: "Ich danke ___ herzlich für die Einladung.", word: "SIE (Вы вежл.)", answer: "Ihnen", hint: "Глагол danken требует Dativ (вежливая форма Sie) → Ihnen." },
    { text: "Wo hast du ___ Schlüssel gefunden?", word: "MEIN", answer: "meinen", hint: "Akkusativ, м. род (der Schlüssel) → meinen." },
    { text: "Das Geschenk ist für ___ Schwester.", word: "MEIN", answer: "meine", hint: "Предлог für требует Akkusativ, ж. род (die Schwester) → meine." },
    { text: "Wir setzen ___ an den Tisch.", word: "WIR (себя)", answer: "uns", hint: "Возвратное местоимение для wir → uns." },
    { text: "Er hilft ___ Oma im Garten.", word: "SEIN", answer: "seiner", hint: "Глагол helfen требует Dativ, ж. род (die Oma) → seiner." },
    { text: "Ich habe ___ gestern ein neues Handy gekauft.", word: "ICH (себе)", answer: "mir", hint: "Возвратное местоимение в Dativ (купил кому? себе) → mir." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "pronomen");
  if (!t) return;
  t.tasks.push(
    { text: "Erzählst du ___ von deiner Reise?", word: "ICH", answer: "mir", hint: "Dativ от ich (кому?) → mir." },
    { text: "Sie liebt ___ kleinen Hund sehr.", word: "SIE (она)", answer: "ihren", hint: "Akkusativ, м. род (der Hund), притяж. мест. от sie (она) → ihren." },
    { text: "Wir fahren ohne ___ Eltern ins Ferienlager.", word: "WIR", answer: "unsere", hint: "Предлог ohne требует Akkusativ, множ. число → unsere." },
    { text: "Der Arzt untersucht ___ gründlich.", word: "ICH", answer: "mich", hint: "Akkusativ от ich (кого? untersuchen + Akk.) → mich." },
    { text: "Hast du Zeit für ___?", word: "WIR", answer: "uns", hint: "Предлог für требует Akkusativ (от wir) → uns." },
    { text: "Die Schüler zeigen ___ Lehrerin ihre Hefte.", word: "SIE (они)", answer: "ihrer", hint: "Dativ (кому?), ж. род (die Lehrerin), притяж. мест. от sie (они) → ihrer." },
    { text: "Ich wünsche ___ viel Glück bei der Prüfung!", word: "IHR", answer: "euch", hint: "Dativ от ihr (вам) → euch." },
    { text: "Setzt ___ bitte auf eure Plätze!", word: "IHR (себя)", answer: "euch", hint: "Возвратное местоимение для ihr (вы) → euch." },
    { text: "Er spielt gern mit ___ Bruder.", word: "ER", answer: "seinem", hint: "Dativ (mit + Dat.), м. род (der Bruder) → seinem." },
    { text: "Ich habe ___ lange nicht gesehen.", word: "SIE (она)", answer: "sie", hint: "Akkusativ от sie (она) → sie." },
    { text: "Wir gratulieren ___ zum Geburtstag!", word: "ER", answer: "ihm", hint: "Глагол gratulieren требует Dativ (кому? от er) → ihm." },
    { text: "Sie kümmert ___ um ihre kranke Großmutter.", word: "SIE (она, себя)", answer: "sich", hint: "Возвратное местоимение в 3-м лице → sich." },
    { text: "Das ist nicht mein Buch, das ist ___ Buch.", word: "DU", answer: "dein", hint: "Nominativ, ср. род (das Buch), притяж. мест. от du → dein." },
    { text: "Wir gehen mit ___ Hund im Park spazieren.", word: "WIR", answer: "unserem", hint: "Dativ (mit + Dat.), м. род (der Hund) → unserem." },
    { text: "Kann ich ___ helfen?", word: "SIE (Вы вежл.)", answer: "Ihnen", hint: "Глагол helfen требует Dativ (вежливая форма Sie) → Ihnen." },
    { text: "Ich ärgere ___ über das schlechte Wetter.", word: "ICH (себя)", answer: "mich", hint: "Возвратное местоимение для ich (Akk.) → mich." },
    { text: "Sie fährt zu ___ Großeltern aufs Land.", word: "SIE (она)", answer: "ihren", hint: "Dativ (zu + Dat.), множ. число (die Großeltern) → ihren." },
    { text: "Er hat ___ in dieses Mädchen verliebt.", word: "ER (себя)", answer: "sich", hint: "Возвратное местоимение в 3-м лице → sich." },
    { text: "Warum antwortest du ___ nicht?", word: "ICH", answer: "mir", hint: "Глагол antworten требует Dativ (кому?) → mir." },
    { text: "Das Haus gehört ___ Onkel.", word: "MEIN", answer: "meinem", hint: "Глагол gehören требует Dativ, м. род (der Onkel) → meinem." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "deklination");
  if (!t) return;
  t.tasks.push(
    { text: "Ein ___ Freund hilft immer in der Not.", word: "GUT", answer: "guter", hint: "Nominativ, м. род (der Freund), неопределённый артикль ein → сильное окончание -er." },
    { text: "Ich habe gestern einen ___ Film im Kino gesehen.", word: "SPANNEND", answer: "spannenden", hint: "Akkusativ, м. род (der Film), артикль einen → окончание -en." },
    { text: "Das ___ Mädchen singt sehr schön.", word: "KLEIN", answer: "kleine", hint: "Nominativ, ср. род (das Mädchen), определённый артикль das → слабое окончание -e." },
    { text: "Für meine ___ Mutter kaufe ich rote Rosen.", word: "LIEB", answer: "liebe", hint: "Akkusativ (предлог für + Akk.), ж. род (die Mutter), притяж. мест. meine → -e." },
    { text: "Er trinkt morgens gern ___ Kaffee ohne Milch.", word: "STARK", answer: "starken", hint: "Akkusativ, м. род (der Kaffee), нулевой артикль → сильное окончание -en." },
    { text: "Wir haben eine ___ Wohnung im Zentrum gemietet.", word: "HELL", answer: "helle", hint: "Akkusativ, ж. род (die Wohnung), неопределённый артикль eine → -e." },
    { text: "Die ___ Touristen fotografieren das Rathaus.", word: "NEUGIERIG", answer: "neugierigen", hint: "Nominativ, мн. число, определённый артикль die → окончание -en." },
    { text: "Ohne einen ___ Regenschirm gehe ich heute nicht raus.", word: "GROSS", answer: "großen", hint: "Akkusativ (предлог ohne + Akk.), м. род (der Regenschirm), артикль einen → -en." },
    { text: "Auf dem Sofa liegt ein ___ Kissen.", word: "WEICH", answer: "weiches", hint: "Nominativ, ср. род (das Kissen), неопределённый артикль ein → -es." },
    { text: "Sie kauft sich ein ___ Kleid für die Party.", word: "ELEGANT", answer: "elegantes", hint: "Akkusativ, ср. род (das Kleid), неопределённый артикль ein → -es." },
    { text: "Durch den ___ Wald führt ein schmaler Weg.", word: "DUNKEL", answer: "dunklen", hint: "Akkusativ (durch + Akk.), м. род (der Wald), артикль den → -en (у dunkel выпадает -e- перед l: dunklen)." },
    { text: "Meine ___ Schwester studiert an der Universität.", word: "ÄLTER", answer: "ältere", hint: "Nominativ, ж. род (die Schwester), притяж. мест. meine → -e." },
    { text: "Ich esse zum Abendessen ___ Salat mit Tomaten.", word: "FRISCH", answer: "frischen", hint: "Akkusativ, м. род (der Salat), нулевой артикль → сильное окончание -en." },
    { text: "Das ist ein ___ Problem für unsere Gruppe.", word: "ERNST", answer: "ernstes", hint: "Nominativ, ср. род (das Problem), неопределённый артикль ein → -es." },
    { text: "Wir brauchen für die Reise zwei ___ Koffer.", word: "LEICHT", answer: "leichte", hint: "Akkusativ, мн. число после числительного zwei → сильное окончание -e." },
    { text: "Der ___ Sportler hat den ersten Platz gewonnen.", word: "JUNG", answer: "junge", hint: "Nominativ, м. род (der Sportler), определённый артикль der → слабое -e." },
    { text: "Ich lese gern ___ Bücher über Geschichte.", word: "INTERESSANT", answer: "interessante", hint: "Akkusativ, мн. число, нулевой артикль → сильное окончание -e." },
    { text: "Er trägt heute einen ___ Anzug und eine Krawatte.", word: "SCHWARZ", answer: "schwarzen", hint: "Akkusativ, м. род (der Anzug), артикль einen → -en." },
    { text: "In der Vase stehen ___ Blumen.", word: "SCHÖN", answer: "schöne", hint: "Nominativ, мн. число, нулевой артикль → сильное окончание -e." },
    { text: "Das ___ Haus am Ende der Straße gehört meinem Onkel.", word: "ALT", answer: "alte", hint: "Nominativ, ср. род (das Haus), определённый артикль das → -e." },
    { text: "Hast du meinen ___ Rucksack gesehen?", word: "GRÜN", answer: "grünen", hint: "Akkusativ, м. род (der Rucksack), притяж. мест. meinen → -en." },
    { text: "Wir machen am Wochenende einen ___ Ausflug.", word: "LANG", answer: "langen", hint: "Akkusativ, м. род (der Ausflug), артикль einen → -en." },
    { text: "Diese ___ Aufgabe kann ich allein nicht lösen.", word: "SCHWER", answer: "schwere", hint: "Akkusativ, ж. род (die Aufgabe), указательное местоимение diese → -e." },
    { text: "Zum Geburtstag hat er ein ___ Fahrrad bekommen.", word: "MODERN", answer: "modernes", hint: "Akkusativ, ср. род (das Fahrrad), неопределённый артикль ein → -es." },
    { text: "Kaltes Wasser und ___ Luft sind sehr gesund.", word: "SAUBER", answer: "saubere", hint: "Nominativ, ж. род (die Luft), нулевой артикль → сильное окончание -e." },
    { text: "Ich suche ein ___ Geschenk für meinen Vater.", word: "PASSEND", answer: "passendes", hint: "Akkusativ, ср. род (das Geschenk), неопределённый артикль ein → -es." },
    { text: "Alle ___ Plätze im Zug waren schon besetzt.", word: "FREI", answer: "freien", hint: "Nominativ, мн. число после alle → окончание -en." },
    { text: "Sie hat heute keine ___ Laune.", word: "GUT", answer: "gute", hint: "Akkusativ, ж. род (die Laune), отрицание keine → -e." },
    { text: "Ein ___ Tag beginnt mit einem leckeren Frühstück.", word: "SCHÖN", answer: "schöner", hint: "Nominativ, м. род (der Tag), неопределённый артикль ein → сильное -er." },
    { text: "Wir wandern durch das ___ Tal.", word: "GRÜN", answer: "grüne", hint: "Akkusativ (durch + Akk.), ср. род (das Tal), определённый артикль das → -e." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "deklination");
  if (!t) return;
  t.tasks.push(
    { text: "Wir fahren am Wochenende zu unseren ___ Großeltern.", word: "LIEB", answer: "lieben", hint: "Dativ (предлог zu + Dat.), мн. число, притяж. мест. unseren → -en." },
    { text: "Er wohnt in einem ___ Haus am Stadtrand.", word: "KLEIN", answer: "kleinen", hint: "Dativ (где? in + Dat.), ср. род (das Haus), артикль einem → -en." },
    { text: "Die Kinder spielen mit dem ___ Ball im Hof.", word: "ROT", answer: "roten", hint: "Dativ (предлог mit + Dat.), м. род (der Ball), артикль dem → -en." },
    { text: "Aus der ___ Schule kommen viele fröhliche Kinder.", word: "ALT", answer: "alten", hint: "Dativ (предлог aus + Dat.), ж. род (die Schule), артикль der → -en." },
    { text: "Das ist das Auto meines ___ Bruders.", word: "JÜNGER", answer: "jüngeren", hint: "Genitiv (кого? meines), м. род (der Bruder) → окончание -en." },
    { text: "Sie hilft einer ___ Frau beim Einkaufen.", word: "ALT", answer: "alten", hint: "Dativ (глагол helfen требует Dativ), ж. род, артикль einer → -en." },
    { text: "Auf dem ___ Tisch liegen viele bunte Stifte.", word: "GROSS", answer: "großen", hint: "Dativ (где? auf + Dat.), м. род (der Tisch), артикль dem → -en." },
    { text: "Wir sprechen oft über die Probleme der ___ Welt.", word: "MODERN", answer: "modernen", hint: "Genitiv (чего? der), ж. род (die Welt) → окончание -en." },
    { text: "Nach dem ___ Unterricht gehen wir ins Café.", word: "LANG", answer: "langen", hint: "Dativ (предлог nach + Dat.), м. род (der Unterricht), артикль dem → -en." },
    { text: "Er schreibt den Brief mit einem ___ Kugelschreiber.", word: "SCHWARZ", answer: "schwarzen", hint: "Dativ (mit + Dat.), м. род (der Kugelschreiber), артикль einem → -en." },
    { text: "In den ___ Ferien reisen wir nach Österreich.", word: "NÄCHST", answer: "nächsten", hint: "Dativ (когда? in + Dat.), мн. число, артикль den → -en." },
    { text: "Das Kleid meiner ___ Schwester ist sehr schön.", word: "KLEIN", answer: "kleinen", hint: "Genitiv (кого? meiner), ж. род (die Schwester) → окончание -en." },
    { text: "Bei ___ Wetter bleiben wir lieber zu Hause.", word: "SCHLECHT", answer: "schlechtem", hint: "Dativ (предлог bei + Dat.), ср. род (das Wetter), нулевой артикль → сильное окончание -em." },
    { text: "Mit ___ Geduld kann man jede Fremdsprache lernen.", word: "VIEL", answer: "vieler", hint: "Dativ (mit + Dat.), ж. род (die Geduld), нулевой артикль → сильное окончание -er." },
    { text: "Sie sitzt auf einem ___ Stuhl am Fenster.", word: "BEQUEM", answer: "bequemen", hint: "Dativ (где? auf + Dat.), м. род (der Stuhl), артикль einem → -en." },
    { text: "Der Lehrer lobt die Arbeit des ___ Schülers.", word: "FLEISSIG", answer: "fleißigen", hint: "Genitiv (кого? des), м. род (der Schüler) → окончание -en." },
    { text: "Von dem ___ Berg hat man eine tolle Aussicht.", word: "HOCH", answer: "hohen", hint: "Dativ (предлог von + Dat.), м. род (der Berg), артикль dem → -en (у hoch в склонении выпадает c: hohen)." },
    { text: "Wir danken dem ___ Arzt für seine Hilfe.", word: "NETT", answer: "netten", hint: "Dativ (глагол danken требует Dativ), м. род, артикль dem → -en." },
    { text: "In dieser ___ Stadt gibt es viele Museen.", word: "BERÜHMT", answer: "berühmten", hint: "Dativ (где? in + Dat.), ж. род, указат. местоимение dieser → -en." },
    { text: "Er fährt mit seiner ___ Freundin ans Meer.", word: "NEU", answer: "neuen", hint: "Dativ (mit + Dat.), ж. род (die Freundin), притяж. мест. seiner → -en." },
    { text: "Die Geschichte dieses ___ Schlosses ist sehr spannend.", word: "ALT", answer: "alten", hint: "Genitiv (чего? dieses), ср. род (das Schloss) → окончание -en." },
    { text: "Ich trinke Tee am liebsten aus einer ___ Tasse.", word: "GROSS", answer: "großen", hint: "Dativ (aus + Dat.), ж. род (die Tasse), артикль einer → -en." },
    { text: "Bei unserem ___ Treffen haben wir viel gelacht.", word: "LETZT", answer: "letzten", hint: "Dativ (bei + Dat.), ср. род (das Treffen), притяж. мест. unserem → -en." },
    { text: "Die Blätter der ___ Bäume werden im Herbst gelb.", word: "HOCH", answer: "hohen", hint: "Genitiv (чего? der), мн. число (die Bäume) → -en (высокий — hohen)." },
    { text: "Sie arbeitet in einem ___ Krankenhaus im Zentrum.", word: "MODERN", answer: "modernen", hint: "Dativ (где? in + Dat.), ср. род (das Krankenhaus), артикль einem → -en." },
    { text: "Mit ___ Freunden macht jede Reise mehr Spaß.", word: "GUT", answer: "guten", hint: "Dativ (mit + Dat.), мн. число, нулевой артикль → сильное окончание -en." },
    { text: "Er steht vor dem ___ Gebäude der Universität.", word: "SCHÖN", answer: "schönen", hint: "Dativ (где? vor + Dat.), ср. род (das Gebäude), артикль dem → -en." },
    { text: "Nach einer ___ Woche kehren wir nach Hause zurück.", word: "LANG", answer: "langen", hint: "Dativ (nach + Dat.), ж. род (die Woche), артикль einer → -en." },
    { text: "Die Eltern sind stolz auf die Erfolge ihrer ___ Kinder.", word: "KLUG", answer: "klugen", hint: "Genitiv (кого? ihrer), мн. число (die Kinder) → окончание -en." },
    { text: "In einem ___ Park kann man sich gut erholen.", word: "RUHIG", answer: "ruhigen", hint: "Dativ (где? in + Dat.), м. род (der Park), артикль einem → -en." }
  );
})();
(function() {
  const t = window.GRAMMAR_DATA.find(x => x.id === "praesens");
  if (!t) return;
  t.tasks.push(
    { text: "Mein Bruder ___ jeden Tag ein interessantes Buch.", word: "LESEN", answer: "liest", hint: "Сильный глагол lesen в 3-м лице ед.ч. (er) меняет корневую гласную e → ie: liest." },
    { text: "Wohin ___ ihr am Wochenende mit dem Zug?", word: "FAHREN", answer: "fahrt", hint: "Во 2-м лице мн.ч. (ihr) умлаут не ставится → fahrt." },
    { text: "Meine Schwester ___ sehr gut Englisch und Deutsch.", word: "SPRECHEN", answer: "spricht", hint: "Сильный глагол sprechen в 3-м лице ед.ч. меняет e → i: spricht." },
    { text: "Warum ___ du so selten deine Großeltern?", word: "BESUCHEN", answer: "besuchst", hint: "Слабый глагол besuchen (du) → besuchst." },
    { text: "Der kleine Junge ___ am liebsten Schokoladeneis.", word: "ESSEN", answer: "isst", hint: "Сильный глагол essen в 3-м лице ед.ч. меняет e → i: isst." },
    { text: "Wie lange ___ du morgens am Sonntag?", word: "SCHLAFEN", answer: "schläfst", hint: "Сильный глагол schlafen во 2-м лице ед.ч. (du) получает умлаут: schläfst." },
    { text: "Unsere Lehrerin ___ uns immer bei schweren Aufgaben.", word: "HELFEN", answer: "hilft", hint: "Сильный глагол helfen в 3-м лице ед.ч. меняет e → i: hilft." },
    { text: "Was ___ du deiner Mutter zum Geburtstag?", word: "GEBEN", answer: "gibst", hint: "Сильный глагол geben во 2-м лице ед.ч. (du) меняет e → i: gibst." },
    { text: "Er ___ jeden Morgen eine Tasse schwarzen Kaffee.", word: "NEHMEN", answer: "nimmt", hint: "Исключение nehmen в 3-м лице ед.ч.: меняет e → i и удваивает m: nimmt." },
    { text: "Der Sportler ___ jeden Abend fünf Kilometer im Park.", word: "LAUFEN", answer: "läuft", hint: "Сильный глагол laufen в 3-м лице ед.ч. получает умлаут äu: läuft." },
    { text: "___ du heute Abend den neuen Film im Fernsehen?", word: "SEHEN", answer: "Siehst", hint: "Сильный глагол sehen во 2-м лице ед.ч. (du) меняет e → ie: Siehst." },
    { text: "Mein Vater ___ sehr gut Auto.", word: "FAHREN", answer: "fährt", hint: "Сильный глагол fahren в 3-м лице ед.ч. получает умлаут ä: fährt." },
    { text: "Wann ___ der Unterricht in eurer Schule?", word: "BEGINNEN", answer: "beginnt", hint: "Слабый глагол beginnen в 3-м лице ед.ч. → beginnt." },
    { text: "Die Kinder ___ im Sommer oft im Fluss.", word: "SCHWIMMEN", answer: "schwimmen", hint: "Множественное число (die Kinder = sie) → schwimmen." },
    { text: "Du ___ heute eine sehr schöne Jacke!", word: "TRAGEN", answer: "trägst", hint: "Сильный глагол tragen во 2-м лице ед.ч. получает умлаут ä: trägst." },
    { text: "Meine Oma ___ am Wochenende einen Apfelkuchen.", word: "BACKEN", answer: "bäckt", hint: "Сильный глагол backen в 3-м лице ед.ч. получает умлаут: bäckt (допускается также backt)." },
    { text: "Warum ___ du so laut?", word: "RUFEN", answer: "rufst", hint: "Глагол rufen во 2-м лице ед.ч. не получает умлаут → rufst." },
    { text: "Er ___ die Antwort auf diese Frage leider nicht.", word: "WISSEN", answer: "weiß", hint: "Неправильный глагол wissen в 3-м лице ед.ч. → weiß." },
    { text: "Wir ___ uns morgen um fünf Uhr am Bahnhof.", word: "TREFFEN", answer: "treffen", hint: "1-е лицо мн.ч. (wir) совпадает с инфинитивом → treffen." },
    { text: "Wen ___ du heute im Kino?", word: "TREFFEN", answer: "triffst", hint: "Сильный глагол treffen во 2-м лице ед.ч. меняет e → i: triffst." },
    { text: "Das kleine Kind ___ schon gut lesen und schreiben.", word: "KÖNNEN", answer: "kann", hint: "Модальный глагол können в 3-м лице ед.ч. → kann." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_past");
  if (!t) return;
  t.tasks = t.tasks.filter(x => x.text && Array.isArray(x.options));
  t.tasks.push(
    { text: "В диалоге: — Was hast du am Wochenende gemacht? — Ich ___ mit Freunden Fußball gespielt.", options: ["habe", "bin", "war"], correctIdx: 0, hint: "В разговорном диалоге используем Perfekt. Глагол spielen не обозначает движение → haben." },
    { text: "В рассказе о прошлом: Es war ein warmer Tag. Plötzlich ___ es stark zu regnen.", options: ["begann", "hat begonnen", "beginnt"], correctIdx: 0, hint: "Повествование о прошлом (сплошной рассказ) ведётся в Präteritum → begann." },
    { text: "В диалоге: — Wann ___ du gestern nach Hause gekommen? — Um zehn Uhr abends.", options: ["bist", "hast", "warst"], correctIdx: 0, hint: "В диалоге используем Perfekt. Глагол kommen обозначает движение → sein (bist)." },
    { text: "В биографии: Johann Wolfgang von Goethe ___ 1749 in Frankfurt am Main geboren.", options: ["wurde", "ist", "hat"], correctIdx: 0, hint: "Биографические факты в прошлом оформляются в Präteritum Passiv → wurde ... geboren." },
    { text: "В диалоге: — Hast du den neuen Film schon ___? — Ja, er ist super!", options: ["gesehen", "sah", "gesieht"], correctIdx: 0, hint: "В вопросе в Perfekt после вспомогательного глагола hast нужен Partizip II → gesehen." },
    { text: "В сказке: Es ___ einmal ein armer Müller, der drei Söhne hatte.", options: ["war", "ist gewesen", "hatte"], correctIdx: 0, hint: "В сказках и историях всегда используется Präteritum → war." },
    { text: "В диалоге: — Wohin ___ ihr im letzten Sommer geflogen? — Nach Spanien.", options: ["seid", "habt", "wart"], correctIdx: 0, hint: "В диалоге — Perfekt. Глагол fliegen (полёт/перемещение) требует sein → seid." },
    { text: "В рассказе: Als ich die Tür ___, sah ich meinen Hund auf dem Sofa.", options: ["öffnete", "habe geöffnet", "öffne"], correctIdx: 0, hint: "Придаточное с als в прошлом + рассказ → Präteritum (öffnete)." },
    { text: "В диалоге: — Warum ___ du heute so spät aufgewacht? — Mein Wecker hat nicht geklingelt.", options: ["bist", "hast", "warst"], correctIdx: 0, hint: "Глагол aufwachen (просыпаться = смена состояния) в Perfekt требует sein → bist." },
    { text: "В письме другу: Gestern ___ wir einen tollen Ausflug ans Meer gemacht.", options: ["haben", "sind", "machten"], correctIdx: 0, hint: "В личном письме о недавних событиях используется Perfekt (machen + haben)." },
    { text: "В тексте о истории: Im Jahr 1989 ___ die Berliner Mauer.", options: ["fiel", "ist gefallen", "fallte"], correctIdx: 0, hint: "Исторические события в текстах описываются в Präteritum → fiel (от fallen)." },
    { text: "В диалоге: — Wie lange ___ du auf den Bus gewartet? — Nur fünf Minuten.", options: ["hast", "bist", "wartetest"], correctIdx: 0, hint: "В диалоге — Perfekt. Глагол warten требует haben → hast." },
    { text: "В рассказе: Der Junge nahm seinen Rucksack und ___ schnell zur Schule.", options: ["lief", "ist gelaufen", "laufte"], correctIdx: 0, hint: "Цепочка действий в рассказе (nahm ... und lief) идёт в Präteritum → lief." },
    { text: "В диалоге: — Was ___ denn hier passiert? — Eine Vase ist heruntergefallen.", options: ["ist", "hat", "war"], correctIdx: 0, hint: "Глагол passieren (происходить) в Perfekt всегда требует sein → ist." },
    { text: "В диалоге: — ___ du früher oft deine Großeltern besucht? — Ja, jeden Sommer.", options: ["Hast", "Bist", "Warst"], correctIdx: 0, hint: "В диалоге с Partizip II (besucht) нужен вспомогательный глагол haben → Hast." },
    { text: "В рассказе: Während ich das Buch ___, schlief meine kleine Schwester ein.", options: ["las", "habe gelesen", "leste"], correctIdx: 0, hint: "Одновременные действия в прошлом в рассказе → Präteritum (las)." },
    { text: "В диалоге: — Wo ___ du gestern Abend? Ich habe dich angerufen. — Im Kino.", options: ["warst", "bist gewesen", "hattest"], correctIdx: 0, hint: "Глагол sein в прошлом даже в диалогах чаще всего ставится в Präteritum → warst." },
    { text: "В диалоге: — ___ ihr eure Hausaufgaben schon gemacht? — Ja, alles fertig!", options: ["Habt", "Seid", "Machtet"], correctIdx: 0, hint: "В диалоге — Perfekt (gemacht + haben) → Habt." },
    { text: "В рассказе: Der alte Mann ___ auf der Bank und fütterte die Tauben.", options: ["saß", "hat gesessen", "sitzte"], correctIdx: 0, hint: "Описание обстановки в рассказе → Präteritum (saß от sitzen)." },
    { text: "В диалоге: — Wohin ___ deine Eltern gestern gefahren? — Zu meiner Tante.", options: ["sind", "haben", "fuhren"], correctIdx: 0, hint: "В диалоге — Perfekt. Глагол fahren (движение) требует sein → sind." },
    { text: "В диалоге: — Wie ___ dir das Konzert gestern gefallen? — Es war fantastisch!", options: ["hat", "ist", "gefiel"], correctIdx: 0, hint: "Глагол gefallen в Perfekt требует haben → hat." },
    { text: "В рассказе: Plötzlich ___ das Telefon und ich nahm den Hörer ab.", options: ["klingelte", "hat geklingelt", "klingelt"], correctIdx: 0, hint: "Последовательность событий в прошлом в рассказе → Präteritum (klingelte)." },
    { text: "В диалоге: — ___ du schon einmal in Berlin gewesen? — Nein, leider noch nicht.", options: ["Bist", "Hast", "Warst"], correctIdx: 0, hint: "В предложении уже есть Partizip II (gewesen), поэтому нужен вспомогательный глагол sein → Bist." },
    { text: "В диалоге: — Was ___ du deiner Freundin zum Geburtstag geschenkt? — Eine Tasche.", options: ["hast", "bist", "schenktest"], correctIdx: 0, hint: "В диалоге с Partizip II (geschenkt) используем haben → hast." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_past");
  if (!t) return;
  t.tasks.push(
    { text: "В рассказе: Als Kind ___ ich jeden Tag mit meinem Hund im Wald.", options: ["spielte", "habe gespielt", "spiele"], correctIdx: 0, hint: "В рассказе о регулярных событиях детства используется Präteritum → spielte." },
    { text: "В диалоге: — Warum ___ du gestern nicht zur Schule gekommen? — Ich war krank.", options: ["bist", "hast", "kamst"], correctIdx: 0, hint: "В диалоге — Perfekt. Глагол kommen (движение) требует sein → bist." },
    { text: "В диалоге: — ___ ihr den Artikel in der Zeitung gelesen? — Ja, sehr interessant.", options: ["Habt", "Seid", "Last"], correctIdx: 0, hint: "В диалоге с Partizip II (gelesen) нужен глагол haben → Habt." },
    { text: "В рассказе: Die Sonne ging unter und es ___ schnell dunkel.", options: ["wurde", "ist geworden", "werdete"], correctIdx: 0, hint: "Повествование о прошлом ведётся в Präteritum → wurde (от werden)." },
    { text: "В диалоге: — Wann ___ der Zug aus München angekommen? — Vor zehn Minuten.", options: ["ist", "hat", "kam"], correctIdx: 0, hint: "Глагол ankommen (прибывать) в Perfekt требует sein → ist." },
    { text: "В письме другу: Am Samstag ___ ich meine Oma im Krankenhaus besucht.", options: ["habe", "bin", "besuchte"], correctIdx: 0, hint: "В личном письме о недавних событиях используется Perfekt (besuchen + haben)." },
    { text: "В рассказе: Er ___ seine Jacke an und ging schnell aus dem Haus.", options: ["zog", "hat gezogen", "ziehte"], correctIdx: 0, hint: "Цепочка действий в рассказе (zog ... an und ging) идёт в Präteritum → zog (от anziehen)." },
    { text: "В диалоге: — Was ___ du heute Morgen zum Frühstück gegessen? — Ein Käsebrot.", options: ["hast", "bist", "aßt"], correctIdx: 0, hint: "В диалоге с Partizip II (gegessen) используем haben → hast." },
    { text: "В рассказе: Niemand ___ die richtige Antwort auf diese schwere Frage.", options: ["wusste", "hat gewusst", "wisste"], correctIdx: 0, hint: "В связном тексте о прошлом используется Präteritum → wusste (от wissen)." },
    { text: "В диалоге: — Wohin ___ dein Bruder nach dem Unterricht gelaufen? — Zum Sportplatz.", options: ["ist", "hat", "lief"], correctIdx: 0, hint: "Глагол laufen (бежать) в Perfekt требует sein → ist." },
    { text: "В диалоге: — ___ du deinen Regenschirm wieder im Bus vergessen? — Leider ja!", options: ["Hast", "Bist", "Vergaßt"], correctIdx: 0, hint: "Глагол vergessen в Perfekt спрягается с haben → Hast." },
    { text: "В рассказе: Wir ___ lange am Ufer des Sees und schauten auf das Wasser.", options: ["standen", "haben gestanden", "stehten"], correctIdx: 0, hint: "Описание ситуации в рассказе ведётся в Präteritum → standen (от stehen)." },
    { text: "В диалоге: — Wie lange ___ ihr in den Alpen geblieben? — Genau zwei Wochen.", options: ["seid", "habt", "bliebt"], correctIdx: 0, hint: "Ловушка ФИПИ! Глагол bleiben (оставаться) в Perfekt всегда требует sein → seid." },
    { text: "В диалоге: — Wer ___ dieses leckere Abendessen gekocht? — Meine Mutter.", options: ["hat", "ist", "kochte"], correctIdx: 0, hint: "В диалоге с Partizip II (gekocht) нужен глагол haben → hat." },
    { text: "В рассказе: Der Tourist ___ nach dem Weg, aber niemand konnte ihm helfen.", options: ["fragte", "hat gefragt", "fragt"], correctIdx: 0, hint: "Повествование в рассказе ведётся в Präteritum → fragte." },
    { text: "В диалоге: — Wann ___ du heute Morgen aufgestanden? — Schon um sechs Uhr.", options: ["bist", "hast", "standst"], correctIdx: 0, hint: "Глагол aufstehen (вставать = смена положения) в Perfekt требует sein → bist." },
    { text: "В рассказе: Sie ___ den Brief zweimal und legte ihn dann auf den Tisch.", options: ["las", "hat gelesen", "leste"], correctIdx: 0, hint: "Цепочка действий в рассказе (las ... und legte) идёт в Präteritum → las." },
    { text: "В диалоге: — ___ ihr gestern Abend im Theater gewesen? — Nein, wir waren zu Hause.", options: ["Seid", "Habt", "Wart"], correctIdx: 0, hint: "В предложении уже есть Partizip II (gewesen), поэтому нужен sein → Seid." },
    { text: "В диалоге: — Warum ___ du mir nicht früher angerufen? — Ich hatte keine Zeit.", options: ["hast", "bist", "riefst"], correctIdx: 0, hint: "Глагол anrufen (звонить) в Perfekt требует haben → hast." },
    { text: "В рассказе: Der Wind ___ stark und die Blätter fielen von den Bäumen.", options: ["wehte", "hat geweht", "weht"], correctIdx: 0, hint: "Описание природы в рассказе о прошлом → Präteritum (wehte)." },
    { text: "В диалоге: — Was ___ denn in der Schule passiert? — Wir haben einen Test geschrieben.", options: ["ist", "hat", "passierte"], correctIdx: 0, hint: "Глагол passieren в Perfekt всегда требует sein → ist." },
    { text: "В письме другу: Letztes Wochenende ___ wir unsere Verwandten auf dem Land besucht.", options: ["haben", "sind", "besuchten"], correctIdx: 0, hint: "В письме другу используем Perfekt (besuchen + haben) → haben." },
    { text: "В рассказе: Er ___ mir die Hand und verabschiedete sich freundlich.", options: ["gab", "hat gegeben", "gebte"], correctIdx: 0, hint: "Последовательность действий в рассказе (gab ... und verabschiedete) → Präteritum (gab)." },
    { text: "В диалоге: — Wohin ___ die Kinder nach der Schule gegangen? — In den Stadtpark.", options: ["sind", "haben", "gingen"], correctIdx: 0, hint: "Глагол gehen (идти) в Perfekt требует sein → sind." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_past");
  if (!t) return;
  t.tasks.push(
    { text: "В рассказе: Als wir am Bahnhof ___, fuhr der Zug gerade ab.", options: ["ankamen", "sind angekommen", "ankommten"], correctIdx: 0, hint: "В придаточном с als в рассказе о прошлом используется Präteritum → ankamen." },
    { text: "В диалоге: — ___ du schon dein Zimmer aufgeräumt? — Ja, vor zehn Minuten.", options: ["Hast", "Bist", "Räumtest"], correctIdx: 0, hint: "Глагол aufräumen (убирать) в Perfekt требует haben → Hast." },
    { text: "В диалоге: — Wann ___ dein Flugzeug in Berlin gelandet? — Um zwölf Uhr mittags.", options: ["ist", "hat", "landete"], correctIdx: 0, hint: "Глагол landen (приземляться = движение) в Perfekt требует sein → ist." },
    { text: "В рассказе: Das kleine Mädchen ___ vor Freude und umarmte seine Mutter.", options: ["lachte", "hat gelacht", "lacht"], correctIdx: 0, hint: "Цепочка действий в рассказе (lachte ... und umarmte) → Präteritum (lachte)." },
    { text: "В диалоге: — Warum ___ ihr gestern so früh nach Hause gegangen? — Wir waren müde.", options: ["seid", "habt", "gingt"], correctIdx: 0, hint: "Глагол gehen в Perfekt требует sein → seid." },
    { text: "В рассказе: Im 19. Jahrhundert ___ viele Menschen aus Europa nach Amerika aus.", options: ["wanderten", "sind ausgewandert", "wanderte"], correctIdx: 0, hint: "Исторические события в текстах описываются в Präteritum → wanderten." },
    { text: "В диалоге: — Was ___ du im Supermarkt gekauft? — Obst, Käse und frisches Brot.", options: ["hast", "bist", "kauftest"], correctIdx: 0, hint: "Глагол kaufen в Perfekt требует haben → hast." },
    { text: "В диалоге: — ___ du gestern Abend lange ferngesehen? — Nein, nur eine halbe Stunde.", options: ["Hast", "Bist", "Sahst"], correctIdx: 0, hint: "Глагол fernsehen (смотреть телевизор) в Perfekt требует haben → Hast." },
    { text: "В рассказе: Der Hund ___ laut, als er den fremden Mann im Garten sah.", options: ["bellte", "hat gebellt", "bellt"], correctIdx: 0, hint: "Повествование о прошлом в рассказе → Präteritum (bellte)." },
    { text: "В диалоге: — Wohin ___ dein Vater heute Morgen gefahren? — Ins Büro.", options: ["ist", "hat", "fuhr"], correctIdx: 0, hint: "Глагол fahren (движение) в Perfekt требует sein → ist." },
    { text: "В письме другу: Gestern ___ ich einen langen Brief von meiner Brieffreundin bekommen.", options: ["habe", "bin", "bekam"], correctIdx: 0, hint: "В письме другу используем Perfekt (bekommen + haben) → habe." },
    { text: "В рассказе: Wir ___ den ganzen Abend am Lagerfeuer und sangen alte Lieder.", options: ["saßen", "haben gesessen", "sitzten"], correctIdx: 0, hint: "Описание обстановки в рассказе о прошлом → Präteritum (saßen от sitzen)." },
    { text: "В диалоге: — Wie schnell ___ du diesen langen Text übersetzt? — In zwanzig Minuten.", options: ["hast", "bist", "übersetztest"], correctIdx: 0, hint: "Глагол übersetzen в Perfekt требует haben → hast." },
    { text: "В диалоге: — ___ ihr im Urlaub viel im Meer geschwommen? — Ja, jeden Tag!", options: ["Seid", "Habt", "Schwammt"], correctIdx: 0, hint: "Глагол schwimmen (плавать = движение) в Perfekt требует sein → Seid." },
    { text: "В рассказе: Der Lehrer ___ die Tür und begrüßte alle Schüler freundlich.", options: ["schloss", "hat geschlossen", "schließte"], correctIdx: 0, hint: "Цепочка действий в рассказе (schloss ... und begrüßte) → Präteritum (schloss)." },
    { text: "В диалоге: — Wann ___ der Unterricht heute begonnen? — Pünktlich um acht Uhr.", options: ["hat", "ist", "begann"], correctIdx: 0, hint: "Ловушка ФИПИ! Глагол beginnen (начинаться) в Perfekt требует haben → hat." },
    { text: "В рассказе: Er ___ den Schlüssel in die Tasche und verließ schnell das Gebäude.", options: ["steckte", "hat gesteckt", "steckt"], correctIdx: 0, hint: "Последовательность действий в рассказе → Präteritum (steckte)." },
    { text: "В диалоге: — Warum ___ du heute ohne Jacke gekommen? Es ist kalt! — Ich habe sie vergessen.", options: ["bist", "hast", "kamst"], correctIdx: 0, hint: "Глагол kommen в Perfekt требует sein → bist." },
    { text: "В диалоге: — ___ du schon einmal auf dem höchsten Berg Deutschlands gewesen? — Ja, im Sommer.", options: ["Bist", "Hast", "Warst"], correctIdx: 0, hint: "С Partizip II (gewesen) используем вспомогательный глагол sein → Bist." },
    { text: "В рассказе: Die Katze ___ leise auf das Fensterbrett und schaute auf die Straße.", options: ["sprang", "ist gesprungen", "springte"], correctIdx: 0, hint: "Цепочка действий в рассказе (sprang ... und schaute) → Präteritum (sprang)." },
    { text: "В диалоге: — Wer ___ dir bei dieser schweren Matheaufgabe geholfen? — Mein älterer Bruder.", options: ["hat", "ist", "half"], correctIdx: 0, hint: "Глагол helfen в Perfekt требует haben → hat." },
    { text: "В рассказе: Damals ___ es noch keine Smartphones und kein schnelles Internet.", options: ["gab", "hat gegeben", "gebte"], correctIdx: 0, hint: "Конструкция es gibt в рассказе о прошлом ставится в Präteritum → es gab." },
    { text: "В диалоге: — Wohin ___ deine Schwester nach dem Abitur gezogen? — Nach Hamburg.", options: ["ist", "hat", "zog"], correctIdx: 0, hint: "Глагол umziehen / ziehen (переезжать = смена места) в Perfekt требует sein → ist." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_passiv");
  if (!t) return;
  t.tasks = t.tasks.filter(x => x.text && Array.isArray(x.options));
  t.tasks.push(
    { text: "Das neue Museum ___ nächstes Jahr im Zentrum eröffnet.", options: ["wird", "werden", "hat"], correctIdx: 0, hint: "Музей открывают (действие над предметом, ед. число) → Passiv Präsens: wird." },
    { text: "Der bekannte Architekt ___ dieses Museum im vorigen Jahrhundert.", options: ["baute", "wurde gebaut", "wird gebaut"], correctIdx: 0, hint: "Архитектор сам построил музей (активное действие в прошлом) → Aktiv Präteritum: baute." },
    { text: "In der Bäckerei ___ jeden Morgen frische Brötchen gebacken.", options: ["werden", "wird", "backen"], correctIdx: 0, hint: "Булочки выпекают (множ. число, Passiv Präsens) → werden." },
    { text: "Meine Oma ___ am Sonntag einen leckeren Apfelkuchen.", options: ["bäckt", "wird gebacken", "wurde gebacken"], correctIdx: 0, hint: "Бабушка сама печёт пирог (активное действие) → Aktiv Präsens: bäckt." },
    { text: "Diese Briefe ___ gestern von der Sekretärin geschrieben.", options: ["wurden", "wurde", "schrieben"], correctIdx: 0, hint: "Письма были написаны секретарём (множ. число, вчера) → Passiv Präteritum: wurden." },
    { text: "Die Sekretärin ___ gestern alle wichtigen Briefe.", options: ["schrieb", "wurde geschrieben", "wird geschrieben"], correctIdx: 0, hint: "Секретарь сама написала письма → Aktiv Präteritum: schrieb." },
    { text: "In Deutschland ___ sehr viel Brot und Käse gegessen.", options: ["wird", "werden", "isst"], correctIdx: 0, hint: "Хлеб и сыр едят (неисчисляемое = ед. число, Passiv Präsens) → wird." },
    { text: "Die Touristen ___ im Restaurant traditionelle deutsche Gerichte.", options: ["essen", "werden gegessen", "wird gegessen"], correctIdx: 0, hint: "Туристы сами едят блюда → Aktiv Präsens: essen." },
    { text: "Das Fenster ___ vor einer Stunde vom Lehrer geöffnet.", options: ["wurde", "wurden", "öffnete"], correctIdx: 0, hint: "Окно было открыто учителем (ед. число, час назад) → Passiv Präteritum: wurde." },
    { text: "Der Lehrer ___ das Fenster, weil es im Klassenzimmer warm war.", options: ["öffnete", "wurde geöffnet", "wird geöffnet"], correctIdx: 0, hint: "Учитель сам открыл окно → Aktiv Präteritum: öffnete." },
    { text: "Die Bücher ___ in der Schulbibliothek kostenlos ausgeliehen.", options: ["werden", "wird", "leihen"], correctIdx: 0, hint: "Книги выдают (множ. число, Passiv Präsens) → werden." },
    { text: "Viele Schüler ___ sich vor den Prüfungen Lehrbücher aus.", options: ["leihen", "werden ausgeliehen", "wird ausgeliehen"], correctIdx: 0, hint: "Ученики сами берут учебники → Aktiv Präsens: leihen." },
    { text: "Alle Tickets für das Konzert ___ schon gestern verkauft.", options: ["wurden", "wurde", "verkauften"], correctIdx: 0, hint: "Билеты были проданы (множ. число, вчера) → Passiv Präteritum: wurden." },
    { text: "Die Kassiererin ___ gestern alle Tickets in einer Stunde.", options: ["verkaufte", "wurde verkauft", "werden verkauft"], correctIdx: 0, hint: "Кассир сама продала все билеты → Aktiv Präteritum: verkaufte." },
    { text: "Hier ___ Deutsch, Englisch und Französisch gesprochen.", options: ["wird", "werden", "spricht"], correctIdx: 0, hint: "Безличный Passiv с наречием hier требует форму 3-го лица ед. числа → wird." },
    { text: "Unsere Nachbarn ___ fließend drei Fremdsprachen.", options: ["sprechen", "werden gesprochen", "wird gesprochen"], correctIdx: 0, hint: "Соседи сами говорят на языках → Aktiv Präsens: sprechen." },
    { text: "Das Zimmer im Hotel ___ jeden Tag sauber gemacht.", options: ["wird", "werden", "macht"], correctIdx: 0, hint: "Комнату убирают каждый день (ед. число, Passiv Präsens) → wird." },
    { text: "Ich ___ mein Zimmer immer am Samstagvormittag sauber.", options: ["mache", "werde gemacht", "wird gemacht"], correctIdx: 0, hint: "Я сам убираю свою комнату → Aktiv Präsens: mache." },
    { text: "Wann ___ diese berühmte Kirche in Dresden gebaut?", options: ["wurde", "wurden", "baute"], correctIdx: 0, hint: "Церковь была построена в прошлом (ед. число) → Passiv Präteritum: wurde." },
    { text: "Im Winter ___ die Straßen in der Stadt regelmäßig geräumt.", options: ["werden", "wird", "räumen"], correctIdx: 0, hint: "Улицы расчищают (множ. число, Passiv Präsens) → werden." },
    { text: "Der Hausmeister ___ morgens den Schnee vor der Schule.", options: ["räumt", "wird geräumt", "wurde geräumt"], correctIdx: 0, hint: "Дворник сам убирает снег → Aktiv Präsens: räumt." },
    { text: "Der Text ___ von den Schülern ohne Wörterbuch übersetzt.", options: ["wurde", "wurden", "übersetzte"], correctIdx: 0, hint: "Текст был переведён учениками (ед. число) → Passiv Präteritum: wurde." },
    { text: "Mein Freund ___ diesen Artikel in zwanzig Minuten.", options: ["übersetzte", "wurde übersetzt", "wird übersetzt"], correctIdx: 0, hint: "Друг сам перевёл статью → Aktiv Präteritum: übersetzte." },
    { text: "In diesem Werk ___ moderne Elektroautos produziert.", options: ["werden", "wird", "produzieren"], correctIdx: 0, hint: "Электромобили производятся (множ. число, Passiv Präsens) → werden." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_passiv");
  if (!t) return;
  t.tasks.push(
    { text: "Die Zeitung ___ jeden Morgen von meinem Großvater gelesen.", options: ["wird", "werden", "liest"], correctIdx: 0, hint: "Газета читается дедушкой (ед. число, Passiv Präsens) → wird." },
    { text: "Mein Großvater ___ jeden Morgen beim Frühstück die Zeitung.", options: ["liest", "wird gelesen", "wurde gelesen"], correctIdx: 0, hint: "Дедушка сам читает газету → Aktiv Präsens: liest." },
    { text: "Das Paket ___ gestern pünktlich vom Kurier geliefert.", options: ["wurde", "wurden", "lieferte"], correctIdx: 0, hint: "Посылка была доставлена курьером (ед. число, вчера) → Passiv Präteritum: wurde." },
    { text: "Der Kurier ___ gestern das schwere Paket bis an die Tür.", options: ["lieferte", "wurde geliefert", "wird geliefert"], correctIdx: 0, hint: "Курьер сам доставил посылку → Aktiv Präteritum: lieferte." },
    { text: "Im Herbst ___ in den Gärten viele Äpfel geerntet.", options: ["werden", "wird", "ernten"], correctIdx: 0, hint: "Яблоки собирают (множ. число, Passiv Präsens) → werden." },
    { text: "Unsere Familie ___ im September alle Äpfel im Garten.", options: ["erntet", "wird geerntet", "wurden geerntet"], correctIdx: 0, hint: "Семья сама собирает урожай (ед. число) → Aktiv Präsens: erntet." },
    { text: "Das Mittagessen ___ in der Schulmensa um dreizehn Uhr serviert.", options: ["wird", "werden", "serviert"], correctIdx: 0, hint: "Обед подаётся (ед. число, Passiv Präsens) → wird." },
    { text: "Die Köchin ___ den Schülern eine warme Gemüsesuppe.", options: ["serviert", "wird serviert", "werden serviert"], correctIdx: 0, hint: "Повар сама подаёт суп → Aktiv Präsens: serviert." },
    { text: "Die alten Häuser im Zentrum ___ letztes Jahr schön renoviert.", options: ["wurden", "wurde", "renovierten"], correctIdx: 0, hint: "Дома были отремонтированы (множ. число, в прошлом году) → Passiv Präteritum: wurden." },
    { text: "Die Bauarbeiter ___ im Sommer die Fassade unserer Schule.", options: ["renovierten", "wurde renoviert", "werden renoviert"], correctIdx: 0, hint: "Строители сами отремонтировали фасад → Aktiv Präteritum: renovierten." },
    { text: "In diesem Geschäft ___ nur frische Lebensmittel verkauft.", options: ["werden", "wird", "verkaufen"], correctIdx: 0, hint: "Продукты продаются (множ. число, Passiv Präsens) → werden." },
    { text: "Der Verkäufer ___ uns frische Erdbeeren und Kirschen.", options: ["verkauft", "wird verkauft", "werden verkauft"], correctIdx: 0, hint: "Продавец сам продаёт ягоды → Aktiv Präsens: verkauft." },
    { text: "Der Fehler ___ sofort vom Computerprogramm korrigiert.", options: ["wurde", "wurden", "korrigierte"], correctIdx: 0, hint: "Ошибка была исправлена программой (ед. число) → Passiv Präteritum: wurde." },
    { text: "Unsere Lehrerin ___ abends alle Kontrollarbeiten der Klasse.", options: ["korrigierte", "wurde korrigiert", "wird korrigiert"], correctIdx: 0, hint: "Учительница сама проверила работы → Aktiv Präteritum: korrigierte." },
    { text: "In vielen Ländern ___ Englisch schon in der Grundschule gelernt.", options: ["wird", "werden", "lernt"], correctIdx: 0, hint: "Английский язык изучается (ед. число, Passiv Präsens) → wird." },
    { text: "Meine kleine Schwester ___ seit zwei Jahren Englisch.", options: ["lernt", "wird gelernt", "wurde gelernt"], correctIdx: 0, hint: "Сестра сама учит английский → Aktiv Präsens: lernt." },
    { text: "Alle Fragen ___ vom Direktor ausführlich beantwortet.", options: ["wurden", "wurde", "beantworteten"], correctIdx: 0, hint: "На все вопросы ответил директор (множ. число, Passiv Präteritum) → wurden." },
    { text: "Der Direktor ___ geduldig alle Fragen der Eltern.", options: ["beantwortete", "wurde beantwortet", "werden beantwortet"], correctIdx: 0, hint: "Директор сам ответил на вопросы → Aktiv Präteritum: beantwortete." },
    { text: "Die Blumen im Klassenzimmer ___ zweimal pro Woche gegossen.", options: ["werden", "wird", "gießen"], correctIdx: 0, hint: "Цветы поливают (множ. число, Passiv Präsens) → werden." },
    { text: "Wer ___ in eurer Familie die Zimmerpflanzen?", options: ["gießt", "wird gegossen", "werden gegossen"], correctIdx: 0, hint: "Кто сам поливает растения? (активное действие, 3 л. ед.ч.) → Aktiv Präsens: gießt." },
    { text: "Dieser berühmte Roman ___ in über fünfzig Sprachen übersetzt.", options: ["wurde", "wurden", "übersetzte"], correctIdx: 0, hint: "Роман был переведён (ед. число, Passiv Präteritum) → wurde." },
    { text: "Das Licht im Flur ___ abends um zehn Uhr ausgemacht.", options: ["wird", "werden", "macht"], correctIdx: 0, hint: "Свет выключается (ед. число, Passiv Präsens) → wird." },
    { text: "Ich ___ immer das Licht aus, wenn ich das Zimmer verlasse.", options: ["mache", "werde ausgemacht", "wird ausgemacht"], correctIdx: 0, hint: "Я сам выключаю свет → Aktiv Präsens: mache." },
    { text: "Vor hundert Jahren ___ hier eine große Brücke über den Fluss gebaut.", options: ["wurde", "wurden", "baute"], correctIdx: 0, hint: "Мост был построен 100 лет назад (ед. число) → Passiv Präteritum: wurde." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_passiv");
  if (!t) return;
  t.tasks.push(
    { text: "Die Geschenke ___ am Heiligabend unter den Weihnachtsbaum gelegt.", options: ["werden", "wird", "legen"], correctIdx: 0, hint: "Подарки кладутся под ёлку (множ. число, Passiv Präsens) → werden." },
    { text: "Die Eltern ___ die Geschenke heimlich unter den Tannenbaum.", options: ["legen", "werden gelegt", "wird gelegt"], correctIdx: 0, hint: "Родители сами кладут подарки → Aktiv Präsens: legen." },
    { text: "Das Auto meines Vaters ___ gestern in der Werkstatt repariert.", options: ["wurde", "wurden", "reparierte"], correctIdx: 0, hint: "Машина была отремонтирована в мастерской (ед. число, вчера) → Passiv Präteritum: wurde." },
    { text: "Der Mechaniker ___ das kaputte Auto in nur zwei Stunden.", options: ["reparierte", "wurde repariert", "wird repariert"], correctIdx: 0, hint: "Механик сам починил машину → Aktiv Präteritum: reparierte." },
    { text: "In dieser Fabrik ___ hochwertige Möbel aus Holz hergestellt.", options: ["werden", "wird", "herstellen"], correctIdx: 0, hint: "Мебель производится (множ. число, Passiv Präsens) → werden." },
    { text: "Diese Firma ___ moderne Möbel für Schulen und Büros her.", options: ["stellt", "wird hergestellt", "werden hergestellt"], correctIdx: 0, hint: "Фирма сама производит мебель (глагол herstellen с отделяемой приставкой) → Aktiv Präsens: stellt." },
    { text: "Der Vertrag ___ gestern von beiden Direktoren unterschrieben.", options: ["wurde", "wurden", "unterschrieb"], correctIdx: 0, hint: "Договор был подписан директорами (ед. число, вчера) → Passiv Präteritum: wurde." },
    { text: "Der Direktor ___ alle wichtigen Dokumente am Morgen.", options: ["unterschrieb", "wurde unterschrieben", "wird unterschrieben"], correctIdx: 0, hint: "Директор сам подписал документы → Aktiv Präteritum: unterschrieb." },
    { text: "Am Wochenende ___ im Stadtpark oft kostenlose Konzerte organisiert.", options: ["werden", "wird", "organisieren"], correctIdx: 0, hint: "Концерты организуются (множ. число, Passiv Präsens) → werden." },
    { text: "Unsere Schule ___ jedes Jahr ein großes Frühlingsfest.", options: ["organisiert", "wird organisiert", "werden organisiert"], correctIdx: 0, hint: "Школа сама организует праздник → Aktiv Präsens: organisiert." },
    { text: "Die Einladungen zur Party ___ schon vor zwei Wochen verschickt.", options: ["wurden", "wurde", "verschickten"], correctIdx: 0, hint: "Приглашения были разосланы две недели назад (множ. число) → Passiv Präteritum: wurden." },
    { text: "Anna ___ gestern alle Einladungen an ihre Klassenkameraden.", options: ["verschickte", "wurde verschickt", "werden verschickt"], correctIdx: 0, hint: "Анна сама разослала приглашения → Aktiv Präteritum: verschickte." },
    { text: "Das Museum ___ jeden Montag für Besucher geschlossen.", options: ["wird", "werden", "schließt"], correctIdx: 0, hint: "Музей закрывается каждый понедельник (ед. число, Passiv Präsens) → wird." },
    { text: "Der Verkäufer ___ seinen Laden immer um neunzehn Uhr.", options: ["schließt", "wird geschlossen", "wurde geschlossen"], correctIdx: 0, hint: "Продавец сам закрывает магазин → Aktiv Präsens: schließt." },
    { text: "Im Sommer ___ hier am Strand viel Eis und Limonade verkauft.", options: ["wird", "werden", "verkauft"], correctIdx: 0, hint: "Мороженое и лимонад продаются (неисчисляемые = ед. число, Passiv Präsens) → wird." },
    { text: "Die Tür des Hauses ___ abends von innen abgeschlossen.", options: ["wird", "werden", "schließt"], correctIdx: 0, hint: "Дверь запирается изнутри (ед. число, Passiv Präsens) → wird." },
    { text: "Mein Vater ___ immer die Haustür ab, bevor wir schlafen gehen.", options: ["schließt", "wird abgeschlossen", "wurde abgeschlossen"], correctIdx: 0, hint: "Папа сам запирает дверь (глагол abschließen с отделяемой приставкой) → Aktiv Präsens: schließt." },
    { text: "Gestern ___ im Kino ein spannender Abenteuerfilm gezeigt.", options: ["wurde", "wurden", "zeigte"], correctIdx: 0, hint: "Фильм показывали в кинотеатре вчера (ед. число) → Passiv Präteritum: wurde." },
    { text: "Unser Lehrer ___ uns im Unterricht einen kurzen Dokumentarfilm.", options: ["zeigte", "wurde gezeigt", "wird gezeigt"], correctIdx: 0, hint: "Учитель сам показал нам фильм → Aktiv Präteritum: zeigte." },
    { text: "Die neuen Regeln ___ den Schülern am Anfang des Schuljahres erklärt.", options: ["werden", "wird", "erklären"], correctIdx: 0, hint: "Новые правила объясняются ученикам (множ. число, Passiv Präsens) → werden." },
    { text: "Die Trainerin ___ den Kindern die Regeln des neuen Spiels.", options: ["erklärt", "wird erklärt", "werden erklärt"], correctIdx: 0, hint: "Тренер сама объясняет правила → Aktiv Präsens: erklärt." },
    { text: "Alle Bücher ___ pünktlich in die Bibliothek zurückgebracht.", options: ["wurden", "wurde", "zurückbrachten"], correctIdx: 0, hint: "Все книги были возвращены в библиотеку (множ. число) → Passiv Präteritum: wurden." },
    { text: "Ich ___ gestern die geliehenen Bücher in die Bibliothek zurück.", options: ["brachte", "wurde zurückgebracht", "wird zurückgebracht"], correctIdx: 0, hint: "Я сам отнёс книги обратно (глагол zurückbringen) → Aktiv Präteritum: brachte." },
    { text: "In diesem Restaurant ___ nur frische Bio-Produkte verwendet.", options: ["werden", "wird", "verwenden"], correctIdx: 0, hint: "Биопродукты используются (множ. число, Passiv Präsens) → werden." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_conj");
  if (!t) return;
  t.tasks = t.tasks.filter(x => x.text && Array.isArray(x.options));
  t.tasks.push(
    { text: "___ es morgen regnet, bleiben wir zu Hause.", options: ["Wenn", "Als", "Wann"], correctIdx: 0, hint: "Условие в будущем времени («Если завтра пойдёт дождь...») → Wenn." },
    { text: "___ ich gestern nach Hause kam, schlief mein Bruder schon.", options: ["Als", "Wenn", "Wann"], correctIdx: 0, hint: "Однократное событие в прошлом («Когда я вчера пришёл...») → Als." },
    { text: "Kannst du mir sagen, ___ der Zug nach Berlin abfährt?", options: ["wann", "wenn", "als"], correctIdx: 0, hint: "Косвенный вопрос о времени («во сколько / когда отправляется») → wann." },
    { text: "Ich lerne Deutsch, ___ ich in Deutschland studieren möchte.", options: ["weil", "denn", "deshalb"], correctIdx: 0, hint: "Глагол (möchte) стоит в самом конце придаточного → союз weil." },
    { text: "Er geht heute nicht in die Schule, ___ er ist krank.", options: ["denn", "weil", "obwohl"], correctIdx: 0, hint: "Прямой порядок слов (глагол ist на 2-м месте) → союз denn." },
    { text: "Ich habe heute leider ___ Geld dabei.", options: ["kein", "nicht", "keine"], correctIdx: 0, hint: "Отрицание существительного без артикля (das Geld, ср. род) → kein." },
    { text: "Dieses Buch ist ___ interessant, ich lese es nicht weiter.", options: ["nicht", "kein", "keine"], correctIdx: 0, hint: "Отрицание прилагательного (interessant) → строго nicht." },
    { text: "___ gehst du am Samstagabend? — Ins Kino mit Freunden.", options: ["Wohin", "Wo", "Woher"], correctIdx: 0, hint: "Вопрос о направлении движения («Куда ты идёшь?») → Wohin." },
    { text: "___ liegt mein Smartphone? — Auf dem Schreibtisch.", options: ["Wo", "Wohin", "Woher"], correctIdx: 0, hint: "Вопрос о местонахождении («Где лежит?») → Wo." },
    { text: "Ich hänge das neue Bild an ___ Wand.", options: ["die", "der", "dem"], correctIdx: 0, hint: "Вопрос Wohin? (вешаю куда? на стену) → Akkusativ, ж. род (die Wand) → die." },
    { text: "Das Bild hängt schon an ___ Wand.", options: ["der", "die", "den"], correctIdx: 0, hint: "Вопрос Wo? (висит где? на стене) → Dativ, ж. род (die Wand) → der." },
    { text: "Sie fragt mich, ___ ich morgen Zeit für sie habe.", options: ["ob", "dass", "wenn"], correctIdx: 0, hint: "Косвенный вопрос без вопросительного слова («есть ли у меня время») → ob." },
    { text: "Ich weiß genau, ___ du diese Prüfung gut bestehst.", options: ["dass", "ob", "weil"], correctIdx: 0, hint: "Утверждение («я знаю, что ты сдашь») → dass." },
    { text: "___ meine Oma jung war, lebte sie auf dem Land.", options: ["Als", "Wenn", "Wann"], correctIdx: 0, hint: "Период в прошлом («Когда бабушка была молодой») → Als." },
    { text: "Immer ___ ich nach Berlin fahre, besuche ich das Brandenburger Tor.", options: ["wenn", "als", "wann"], correctIdx: 0, hint: "Повторяющееся действие (есть слово immer — «всякий раз, когда») → wenn." },
    { text: "Wir haben im Sommer ___ Zeit für Computerspiele.", options: ["keine", "nicht", "kein"], correctIdx: 0, hint: "Отрицание существительного ж. рода (die Zeit, Akk.) → keine." },
    { text: "Mein Bruder spielt heute ___ Fußball, er macht Hausaufgaben.", options: ["nicht", "kein", "keinen"], correctIdx: 0, hint: "Словосочетание Fußball spielen отрицается через nicht (так как это единое действие)." },
    { text: "Es regnet stark, ___ nehme ich meinen Regenschirm mit.", options: ["deshalb", "weil", "denn"], correctIdx: 0, hint: "Сразу после пропуска стоит глагол (nehme) → наречие-союз deshalb." },
    { text: "___ er müde war, machte er alle Aufgaben bis zum Ende.", options: ["Obwohl", "Deshalb", "Denn"], correctIdx: 0, hint: "Значение уступки («Хотя он устал...») + глагол в конце → Obwohl." },
    { text: "Ich treibe viel Sport, ___ gesund und fit zu bleiben.", options: ["um", "damit", "für"], correctIdx: 0, hint: "Инфинитивный оборот с zu (zu bleiben) → конструкция um ... zu." },
    { text: "Die Mutter spricht leise, ___ das kleine Kind nicht aufwacht.", options: ["damit", "um", "dass"], correctIdx: 0, hint: "Разные подлежащие (Mutter и Kind) и личный глагол в конце → союз damit." },
    { text: "Die Katze springt unter ___ Tisch.", options: ["den", "dem", "der"], correctIdx: 0, hint: "Вопрос Wohin? (прыгает куда? под стол) → Akkusativ, м. род (der Tisch) → den." },
    { text: "Die Katze schläft ruhig unter ___ Tisch.", options: ["dem", "den", "der"], correctIdx: 0, hint: "Вопрос Wo? (спит где? под столом) → Dativ, м. род (der Tisch) → dem." },
    { text: "Ich esse ___ Fleisch, weil ich Vegetarier bin.", options: ["kein", "nicht", "keine"], correctIdx: 0, hint: "Отрицание существительного ср. рода без артикля (das Fleisch) → kein." },
    { text: "Er kommt heute ___ zur Party, weil er lernen muss.", options: ["nicht", "kein", "keine"], correctIdx: 0, hint: "Отрицание глагола (kommt) → строго nicht." }
  );
})();
(function() {
  const t = window.TRAPS_DATA.find(x => x.id === "trap_conj");
  if (!t) return;
  t.tasks.push(
    { text: "___ wir letztes Jahr in München waren, besuchten wir das Deutsche Museum.", options: ["Als", "Wenn", "Wann"], correctIdx: 0, hint: "Однократная поездка в прошлом («Когда мы в прошлом году были...») → Als." },
    { text: "___ du Zeit hast, komm bitte heute Nachmittag zu mir!", options: ["Wenn", "Als", "Wann"], correctIdx: 0, hint: "Условие в настоящем времени («Если у тебя есть время...») → Wenn." },
    { text: "Weißt du, ___ unsere nächste Deutschstunde stattfindet?", options: ["wann", "wenn", "als"], correctIdx: 0, hint: "Косвенный вопрос о времени («когда состоится урок») → wann." },
    { text: "Wir bleiben heute zu Hause, ___ das Wetter ist sehr kalt und windig.", options: ["denn", "weil", "obwohl"], correctIdx: 0, hint: "Прямой порядок слов (глагол ist стоит на 2-м месте) → союз denn." },
    { text: "Sie lernt viele neue Wörter, ___ sie ohne Probleme in Berlin sprechen kann.", options: ["damit", "um", "denn"], correctIdx: 0, hint: "Глагол в личной форме (kann) стоит в конце придаточного цели → союз damit." },
    { text: "Ich habe gestern ___ Fehler in der Kontrollarbeit gemacht.", options: ["keine", "nicht", "kein"], correctIdx: 0, hint: "Отрицание существительного во мн. числе (die Fehler, Akk.) → keine." },
    { text: "Mein Bruder kann noch ___ gut Schwimmen, er lernt es erst.", options: ["nicht", "kein", "keine"], correctIdx: 0, hint: "Отрицание наречия/глагола (nicht gut schwimmen) → строго nicht." },
    { text: "Ich stelle die Vase mit den Blumen auf ___ Tisch.", options: ["den", "dem", "der"], correctIdx: 0, hint: "Вопрос Wohin? (ставлю куда? на стол) → Akkusativ, м. род (der Tisch) → den." },
    { text: "Die Vase mit den Blumen steht schon auf ___ Tisch.", options: ["dem", "den", "das"], correctIdx: 0, hint: "Вопрос Wo? (стоит где? на столе) → Dativ, м. род (der Tisch) → dem." },
    { text: "Der Lehrer fragt, ___ alle Schüler die Hausaufgabe verstanden haben.", options: ["ob", "dass", "weil"], correctIdx: 0, hint: "Косвенный вопрос без вопросительного слова («поняли ли все ученики») → ob." },
    { text: "Es ist sehr wichtig, ___ man jeden Tag frisches Obst und Gemüse isst.", options: ["dass", "ob", "wenn"], correctIdx: 0, hint: "Придаточное изъяснительное («важно, что / чтобы...») → dass." },
    { text: "___ ich ein kleines Kind war, hatte ich Angst vor großen Hunden.", options: ["Als", "Wenn", "Wann"], correctIdx: 0, hint: "Единый период в прошлом («Когда я был маленьким ребёнком») → Als." },
    { text: "Jedes Mal, ___ ich dieses Lied höre, denke ich an den Sommer.", options: ["wenn", "als", "wann"], correctIdx: 0, hint: "Многократное действие в настоящем («Каждый раз, когда...») → wenn." },
    { text: "Er trinkt morgens ___ Kaffee, sondern lieber grünen Tee.", options: ["keinen", "nicht", "kein"], correctIdx: 0, hint: "Отрицание существительного м. рода в Akkusativ (der Kaffee → einen → keinen)." },
    { text: "Dieses Handy ist mir zu teuer, ich kaufe es ___.", options: ["nicht", "kein", "keinen"], correctIdx: 0, hint: "Отрицание глагола с местоимением (kaufe es nicht) → строго nicht." },
    { text: "Ich habe morgen eine wichtige Prüfung, ___ gehe ich heute früh schlafen.", options: ["deshalb", "weil", "denn"], correctIdx: 0, hint: "Сразу после пропуска стоит глагол (gehe) → наречие-союз deshalb." },
    { text: "___ es stark regnete, gingen wir im Park spazieren.", options: ["Obwohl", "Deshalb", "Denn"], correctIdx: 0, hint: "Значение уступки («Хотя шёл сильный дождь...») + глагол в конце → Obwohl." },
    { text: "Er fährt nach Deutschland, ___ seine Sprachkenntnisse zu verbessern.", options: ["um", "damit", "für"], correctIdx: 0, hint: "Инфинитивный оборот с zu (zu verbessern) → конструкция um ... zu." },
    { text: "Ich lege mein Heft in ___ Schultasche.", options: ["die", "der", "den"], correctIdx: 0, hint: "Вопрос Wohin? (кладу куда? в портфель) → Akkusativ, ж. род (die Schultasche) → die." },
    { text: "Mein Heft liegt schon in ___ Schultasche.", options: ["der", "die", "dem"], correctIdx: 0, hint: "Вопрос Wo? (лежит где? в портфеле) → Dativ, ж. род (die Schultasche) → der." }
  );
})();
