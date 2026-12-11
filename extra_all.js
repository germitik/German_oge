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
