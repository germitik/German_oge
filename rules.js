window.RULES_DATA = [
  {
    title: "1. Времена глаголов: Präsens, Präteritum, Perfekt, Futur I",
    html: `
      <p><b>Präsens (Настоящее время):</b> основа + окончания <i>-e, -st, -t, -en, -t, -en</i>.<br>
      ⚠️ Сильные глаголы в <i>du, er/sie/es</i> меняют корневую гласную: <b>e → i/ie</b> (<i>sprechen → spricht, lesen → liest</i>), <b>a → ä</b> (<i>fahren → fährt</i>).</p>
      <p style="margin-top:8px;"><b>Präteritum (Прошедшее повествовательное):</b><br>
      • <b>Слабые глаголы:</b> основа + <b>-te</b> + личное окончание (<i>ich spielte, wir spielten</i>).<br>
      • <b>Сильные глаголы:</b> меняют корень, в 1-м и 3-м лице ед. ч. (<i>ich, er/sie/es</i>) <b>нет окончания</b> (<i>ich ging, er kam, wir fuhren</i>).<br>
      • <b>Исключения:</b> <i>haben → hatte, sein → war, werden → wurde</i>.</p>
      <p style="margin-top:8px;"><b>Perfekt (Прошедшее разговорное):</b> <b>haben / sein</b> (в Präsens) + <b>Partizip II</b> в конце.<br>
      • С <b>sein</b>: движение (<i>gehen, fahren, fliegen</i>), смена состояния (<i>aufstehen, einschlafen</i>) и <i>sein, werden, bleiben</i>.<br>
      • <b>Без ge- в Partizip II:</b> глаголы на <b>-ieren</b> (<i>studiert</i>) и с неотделяемыми приставками <b>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</b> (<i>besucht, verstanden</i>).</p>
      <p style="margin-top:8px;"><b>Futur I (Будущее):</b> <b>werden</b> (в Präsens) + <b>Infinitiv</b> в конце (<i>Ich werde morgen lernen</i>).</p>
    `
  },
  {
    title: "2. Страдательный залог (Passiv: Präsens и Präteritum)",
    html: `
      <p>Действие направлено на предмет (Кем? — <b>von</b> для людей, <b>durch</b> для причин/средств).</p>
      <table class="rule-table">
        <tr><th>Время</th><th>Формула</th><th>Пример</th></tr>
        <tr><td><b>Präsens Passiv</b></td><td>werden + Partizip II</td><td>Das Buch <b>wird</b> oft <b>gelesen</b>.</td></tr>
        <tr><td><b>Präteritum Passiv</b></td><td>wurde + Partizip II</td><td>Die Schule <b>wurde</b> 1990 <b>gebaut</b>.</td></tr>
      </table>
    `
  },
  {
    title: "3. Модальные глаголы и глагол wissen (таблица)",
    html: `
      <p>В <i>ich, er/sie/es</i> в Präsens <b>нет окончаний</b> и меняется корневая гласная:</p>
      <table class="rule-table">
        <tr><th>Инфинитив</th><th>ich / er, sie, es</th><th>wir / sie</th><th>Präteritum</th></tr>
        <tr><td><b>können</b> (мочь)</td><td>kann</td><td>können</td><td>konnte</td></tr>
        <tr><td><b>müssen</b> (должен)</td><td>muss</td><td>müssen</td><td>musste</td></tr>
        <tr><td><b>dürfen</b> (можно)</td><td>darf</td><td>dürfen</td><td>durfte</td></tr>
        <tr><td><b>sollen</b> (следует)</td><td>soll</td><td>sollen</td><td>sollte</td></tr>
        <tr><td><b>wollen</b> (хотеть)</td><td>will</td><td>wollen</td><td>wollte</td></tr>
        <tr><td><b>mögen / möchten</b></td><td>mag / möchte</td><td>mögen / möchten</td><td>mochte</td></tr>
        <tr><td><b>wissen</b> (знать)</td><td>weiß</td><td>wissen</td><td>wusste</td></tr>
      </table>
    `
  },
  {
    title: "4. Таблицы склонения артиклей по падежам (N, G, D, A)",
    html: `
      <p><b>Определённый артикль (der, die, das, die):</b></p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (m)</th><th>Жен. (f)</th><th>Сред. (n)</th><th>Мн. ч. (Pl)</th></tr>
        <tr><td><b>Nominativ</b> (кто? что?)</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
        <tr><td><b>Genitiv</b> (кого? чего?)</td><td>des (+s/es)</td><td>der</td><td>des (+s/es)</td><td>der</td></tr>
        <tr><td><b>Dativ</b> (кому? чему?)</td><td>dem</td><td>der</td><td>dem</td><td>den (+n)</td></tr>
        <tr><td><b>Akkusativ</b> (кого? что?)</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
      </table>
      <p style="margin-top:8px;"><b>Неопределённый артикль (ein, eine, ein) и отрицание kein:</b></p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (m)</th><th>Жен. (f)</th><th>Сред. (n)</th><th>Мн. ч. (только kein)</th></tr>
        <tr><td><b>Nominativ</b></td><td>ein / kein</td><td>eine / keine</td><td>ein / kein</td><td>keine</td></tr>
        <tr><td><b>Genitiv</b></td><td>eines / keines</td><td>einer / keiner</td><td>eines / keines</td><td>keiner</td></tr>
        <tr><td><b>Dativ</b></td><td>einem / keinem</td><td>einer / keiner</td><td>einem / keinem</td><td>keinen</td></tr>
        <tr><td><b>Akkusativ</b></td><td>einen / keinen</td><td>eine / keine</td><td>ein / kein</td><td>keine</td></tr>
      </table>
    `
  },
  {
    title: "5. Степени сравнения прилагательных и ИСКЛЮЧЕНИЯ",
    html: `
      <p><b>Правило:</b> Positiv → Komparativ (<b>-er</b> + <i>als</i>) → Superlativ (<b>am ...-sten</b> или <b>der/die/das ...-ste</b>).<br>
      Односложные прилагательные с <b>a, o, u</b> получают умлаут: <i>alt → älter → am ältesten, jung → jünger → am jüngsten</i>.<br>
      После <b>-d, -t, -s, -ß, -z</b> добавляется <b>-esten</b>: <i>interessant → am interessantesten</i>.</p>
      <table class="rule-table">
        <tr><th>Positiv</th><th>Komparativ</th><th>Superlativ</th></tr>
        <tr><td><b>gut</b> (хороший)</td><td>besser</td><td>am besten / der beste</td></tr>
        <tr><td><b>viel</b> (много)</td><td>mehr</td><td>am meisten / die meisten</td></tr>
        <tr><td><b>gern</b> (охотно)</td><td>lieber</td><td>am liebsten</td></tr>
        <tr><td><b>hoch</b> (высокий)</td><td>höher</td><td>am höchsten / der höchste</td></tr>
        <tr><td><b>nah</b> (близкий)</td><td>näher</td><td>am nächsten / der nächste</td></tr>
      </table>
    `
  },
  {
    title: "6. Склонение прилагательных по падежам (3 таблицы)",
    html: `
      <p><b>1) Слабое склонение (после der, die, das, dieser, jeder, welcher):</b></p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (der)</th><th>Жен. (die)</th><th>Сред. (das)</th><th>Мн. ч. (die)</th></tr>
        <tr><td><b>N</b></td><td>-e</td><td>-e</td><td>-e</td><td>-en</td></tr>
        <tr><td><b>G / D</b></td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr>
        <tr><td><b>A</b></td><td>-en</td><td>-e</td><td>-e</td><td>-en</td></tr>
      </table>
      <p><b>2) Смешанное склонение (после ein, kein, mein, dein, sein, unser...):</b></p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (ein)</th><th>Жен. (eine)</th><th>Сред. (ein)</th><th>Мн. ч. (meine)</th></tr>
        <tr><td><b>N</b></td><td>-er</td><td>-e</td><td>-es</td><td>-en</td></tr>
        <tr><td><b>G / D</b></td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr>
        <tr><td><b>A</b></td><td>-en</td><td>-e</td><td>-es</td><td>-en</td></tr>
      </table>
      <p><b>3) Сильное склонение (без артикля — окончания как у der/die/das, кроме Genitiv m/n = -en):</b><br>
      N: <i>-er, -e, -es, -e</i> | G: <i>-en, -er, -en, -er</i> | D: <i>-em, -er, -em, -en</i> | A: <i>-en, -e, -es, -e</i>.</p>
    `
  },
  {
    title: "7. Местоимения (личные, притяжательные, указательные)",
    html: `
      <p><b>Личные местоимения по падежам (Nominativ — Dativ — Akkusativ):</b></p>
      <table class="rule-table">
        <tr><th>N (кто?)</th><th>D (кому?)</th><th>A (кого?)</th></tr>
        <tr><td>ich</td><td>mir</td><td>mich</td></tr>
        <tr><td>du</td><td>dir</td><td>dich</td></tr>
        <tr><td>er / es</td><td>ihm</td><td>ihn / es</td></tr>
        <tr><td>sie (она)</td><td>ihr</td><td>sie</td></tr>
        <tr><td>wir</td><td>uns</td><td>uns</td></tr>
        <tr><td>ihr (вы)</td><td>euch</td><td>euch</td></tr>
        <tr><td>sie / Sie</td><td>ihnen / Ihnen</td><td>sie / Sie</td></tr>
      </table>
      <p style="margin-top:8px;"><b>Притяжательные:</b> <i>mein, dein, sein, ihr, unser, euer, ihr, Ihr</i> (склоняются как артикль <i>ein / kein</i>).<br>
      <b>Неопределённо-личное man</b> (переводится безлично, глагол в 3-м лице ед. ч.: <i>Hier spricht man Deutsch</i>).</p>
    `
  },
  {
    title: "8. Предлоги и управление (Dativ, Akkusativ, Wo / Wohin)",
    html: `
      <p>• <b>Только Dativ:</b> <i>mit, nach, aus, zu, von, bei, seit, gegenüber</i>.<br>
      • <b>Только Akkusativ:</b> <i>durch, für, ohne, um, gegen, bis, entlang</i>.<br>
      • <b>Двойное управление (in, an, auf, neben, hinter, über, unter, vor, zwischen):</b><br>
      — Вопрос <b>Wo?</b> (Где? покой) → <b>Dativ</b> (<i>Das Buch liegt auf dem Tisch</i>).<br>
      — Вопрос <b>Wohin?</b> (Куда? движение) → <b>Akkusativ</b> (<i>Ich lege das Buch auf den Tisch</i>).</p>
    `
  },
  {
    title: "9. Числительные (порядковые и даты в ОГЭ)",
    html: `
      <p><b>Образование порядковых числительных (какой по счёту?):</b><br>
      • От 1 до 19: корень + <b>-te</b> (<i>der zweite, der neunte</i>).<br>
      • От 20 и выше: корень + <b>-ste</b> (<i>der zwanzigste, der dreißigste</i>).<br>
      • <b>Исключения:</b> <i>1 — der <b>erste</b>, 3 — der <b>dritte</b>, 7 — der <b>siebte</b>, 8 — der <b>achte</b></i>.<br>
      • <b>В датах (когда?):</b> после <i>am</i> добавляется окончание <b>-n</b>: <i>am ersten Mai, am dritten Oktober</i>.</p>
    `
  },
  {
    title: "10. Синтаксис: порядок слов и придаточные предложения",
    html: `
      <p>• <b>Прямой порядок:</b> 1. Подлежащее — 2. Спрягаемый глагол — 3. Второстепенные члены — (в конце: Infinitiv / Partizip II / отделяемая приставка).<br>
      • <b>Обратный порядок:</b> если на 1-м месте обстоятельство времени/места, на 2-м месте всё равно стоит глагол: <i>Heute <b>gehe</b> ich ins Kino</i>.<br>
      • <b>Союзы без изменения порядка (0-я позиция):</b> <i>und, aber, oder, denn, sondern</i>.<br>
      • <b>Придаточные предложения (dass, weil, wenn, als, nachdem, damit, ob):</b> спрягаемый глагол уходит в <b>самый конец</b>: <i>Ich lerne Deutsch, weil ich nach Berlin fahren <b>möchte</b></i>.<br>
      • <b>als vs. wenn:</b> <i>als</i> — однократное действие в прошлом (<i>Als ich 10 Jahre alt war...</i>); <i>wenn</i> — многократное в прошлом или настоящее/будущее.</p>
    `
  },
  {
    title: "11. Словообразование ФИПИ (№29–34): суффиксы и приставки",
    html: `
      <p>• <b>Отрицание:</b> приставка <b>un-</b> (<i>glücklich → unglücklich, möglich → unmöglich</i>).<br>
      • <b>Суффиксы существительных:</b><br>
      — от глаголов: <b>-ung</b> (<i>bilden → die Bildung</i>), <b>-er / -ler / -in</b> (<i>lehren → der Lehrer / die Lehrerin</i>);<br>
      — от прилагательных: <b>-heit</b> (<i>gesund → die Gesundheit</i>), <b>-keit</b> (<i>möglich → die Möglichkeit</i>);<br>
      — от существительных: <b>-schaft</b> (<i>der Freund → die Freundschaft</i>), <b>-chen</b> (<i>das Haus → das Häuschen</i>);<br>
      — интернациональные: <b>-ion, -ik, -ie, -um</b> (<i>die Tradition, die Musik, die Biologie, das Museum</i>).<br>
      • <b>Суффиксы прилагательных:</b><br>
      — <b>-ig</b> (<i>der Wind → windig, die Sonne → sonnig</i>);<br>
      — <b>-lich</b> (<i>der Freund → freundlich, der Tag → täglich</i>);<br>
      — <b>-isch</b> (<i>Russland → russisch, die Schule → schulisch</i>);<br>
      — <b>-los</b> («без» чего-то: <i>die Arbeit → arbeitslos</i>);<br>
      — <b>-bar / -sam</b> (<i>essen → essbar, sparen → sparsam</i>).</p>
    `
  },
  {
    title: "12. Помощь по Аудированию ФИПИ (№1–11)",
    html: `
      <p><b>Задания 1–4 (Сопоставление высказываний):</b><br>
      1. До прослушивания подчеркни ключевые слова в каждом утверждении (чем они отличаются друг от друга).<br>
      2. Остерегайся <b>слов-ловушек</b>: если в аудио прозвучало то же самое слово, что и в пункте, это часто ловушка. Ищи <b>синонимы</b>!<br>
      3. Слушай высказывание до конца — спикер может сначала сказать одно, а после слова <i>aber</i> (но) поменять мнение.</p>
      <p style="margin-top:8px;"><b>Задания 6–11 (Заполнение таблицы — 1 слово):</b><br>
      1. В бланк вписывается строго <b>ОДНО слово БЕЗ артикля</b> (если ответ <i>der Arzt</i>, пишем только <b>Arzt</b>).<br>
      2. Числительные в заданиях 6–11 пишутся <b>словами</b> (например, <i>fünfzehn</i>, а не цифрой 15).<br>
      3. Заранее по вопросу определи часть речи: <i>Wann?</i> (день недели/время года), <i>Wo?</i> (место/страна), <i>Beruf?</i> (профессия), <i>Hobby?</i> (увлечение).</p>
    `
  },
  {
    title: "13. Шаблон и клише для Электронного письма ФИПИ (№35)",
    html: `
      <p><b>Объём:</b> 100–120 слов (строго <b>90–132 слова</b>). Если меньше 90 — ставят 0 баллов за всё письмо!</p>
      <p style="margin-top:8px;"><b>1. Обращение (отдельная строка, с запятой):</b><br>
      <i>Lieber Max,</i> (мальчику) / <i>Liebe Anna,</i> (девочке) / <i>Hallo Max,</i></p>
      <p style="margin-top:8px;"><b>2. Благодарность за письмо (с маленькой буквы после запятой):</b><br>
      <i>vielen Dank für deine E-Mail! Ich habe mich sehr gefreut, wieder von dir zu hören.</i></p>
      <p style="margin-top:8px;"><b>3. Связки для перехода к ответам на 3 вопроса:</b><br>
      • <i>Du fragst mich nach ... (о чём спрашивает друг). Dazu möchte ich sagen, dass ...</i><br>
      • <i>Was ... betrifft, ...</i> (Что касается ...)<br>
      • <i>Übrigens, ...</i> (Кстати, ...)<br>
      • <i>Außerdem ...</i> (Кроме того, ...) / <i>Deshalb ...</i> (Поэтому ...)<br>
      • <i>Meiner Meinung nach ...</i> (По моему мнению, ...)</p>
      <p style="margin-top:8px;"><b>4. Завершающая фраза (надежда на контакт):</b><br>
      <i>Schreib mir bald wieder!</i> / <i>Ich warte auf deine Antwort.</i></p>
      <p style="margin-top:8px;"><b>5. Прощание и подпись (на отдельных строках, БЕЗ точки в конце!):</b><br>
      <i>Viele Grüße</i><br>
      <i>Sasha</i> (только твоё имя, без фамилии и без точки)</p>
    `
  }
];
