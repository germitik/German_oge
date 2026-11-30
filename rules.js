window.RULES_DATA = [
  {
    title: "1. Времена глаголов: Präsens, Präteritum, Perfekt, Futur I",
    html: `
      <p>В заданиях 20–28 чаще всего проверяются формы глаголов в настоящем и прошедшем времени:</p>
      <ul class="rule-list">
        <li><b>Präsens (Настоящее время):</b> основа + окончания <code>-e, -st, -t, -en, -t, -en</code>. У сильных глаголов во 2-м и 3-м лице ед. ч. (<i>du, er/sie/es</i>) меняется корневая гласная: <code>e → i/ie</code> (<code>sprechen → spricht</code>, <code>lesen → liest</code>) и <code>a → ä</code> (<code>fahren → fährt</code>).</li>
        <li><b>Präteritum (Прошедшее повествовательное):</b> используется в рассказах. Слабые глаголы: основа + <code>-te</code> (<code>machen → machte</code>). Сильные глаголы меняют корень и в 1-м/3-м лице ед. ч. не имеют окончания (<code>gehen → ging</code>, <code>kommen → kam</code>). Исключения: <code>haben → hatte</code>, <code>sein → war</code>, <code>werden → wurde</code>.</li>
        <li><b>Perfekt (Прошедшее разговорное):</b> <code>haben / sein</code> + <b>Partizip II</b> (<code>ge- + основа + -t/-en</code>). С глаголами движения и смены состояния ставится <code>sein</code> (<code>ist gefahren</code>, <code>ist aufgestanden</code>).</li>
        <li><b>Partizip II без приставки ge-:</b> глаголы на <code>-ieren</code> (<code>studiert</code>, <code>repariert</code>) и с неотделяемыми приставками <code>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</code> (<code>besucht</code>, <code>verstanden</code>).</li>
        <li><b>Futur I (Будущее время):</b> <code>werden</code> (в Präsens) + <b>Infinitiv</b> в конце предложения (<code>Ich werde morgen lernen</code>).</li>
      </ul>
    `
  },
  {
    title: "2. Страдательный залог (Passiv: Präsens и Präteritum)",
    html: `
      <p>Используется, когда действие направлено на предмет. Действующее лицо вводится предлогом <code>von</code>, причина или средство — <code>durch</code>.</p>
      <table class="rule-table">
        <tr><th>Время</th><th>Формула</th><th>Пример</th></tr>
        <tr><td><b>Präsens Passiv</b></td><td><code>werden</code> + Partizip II</td><td>Das Buch <code>wird</code> oft <code>gelesen</code>.</td></tr>
        <tr><td><b>Präteritum Passiv</b></td><td><code>wurde</code> + Partizip II</td><td>Die Schule <code>wurde</code> 1990 <code>gebaut</code>.</td></tr>
      </table>
    `
  },
  {
    title: "3. Модальные глаголы и глагол wissen",
    html: `
      <p>В 1-м и 3-м лице ед. числа (<i>ich, er/sie/es</i>) в Präsens модальные глаголы <b>не имеют окончаний</b> и меняют корневую гласную:</p>
      <table class="rule-table">
        <tr><th>Инфинитив</th><th>ich / er, sie, es</th><th>wir / sie</th><th>Präteritum</th></tr>
        <tr><td><code>können</code> (мочь)</td><td><code>kann</code></td><td>können</td><td><code>konnte</code></td></tr>
        <tr><td><code>müssen</code> (должен)</td><td><code>muss</code></td><td>müssen</td><td><code>musste</code></td></tr>
        <tr><td><code>dürfen</code> (можно)</td><td><code>darf</code></td><td>dürfen</td><td><code>durfte</code></td></tr>
        <tr><td><code>sollen</code> (следует)</td><td><code>soll</code></td><td>sollen</td><td><code>sollte</code></td></tr>
        <tr><td><code>wollen</code> (хотеть)</td><td><code>will</code></td><td>wollen</td><td><code>wollte</code></td></tr>
        <tr><td><code>mögen / möchten</code></td><td><code>mag / möchte</code></td><td>mögen / möchten</td><td><code>mochte</code></td></tr>
        <tr><td><code>wissen</code> (знать)</td><td><code>weiß</code></td><td>wissen</td><td><code>wusste</code></td></tr>
      </table>
    `
  },
  {
    title: "4. Таблицы склонения артиклей по падежам (N, G, D, A)",
    html: `
      <p><b>Определённый артикль (der, die, das, die):</b></p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (m)</th><th>Жен. (f)</th><th>Сред. (n)</th><th>Мн. ч. (Pl)</th></tr>
        <tr><td><b>Nominativ</b></td><td><code>der</code></td><td><code>die</code></td><td><code>das</code></td><td><code>die</code></td></tr>
        <tr><td><b>Genitiv</b></td><td><code>des</code> (+s/es)</td><td><code>der</code></td><td><code>des</code> (+s/es)</td><td><code>der</code></td></tr>
        <tr><td><b>Dativ</b></td><td><code>dem</code></td><td><code>der</code></td><td><code>dem</code></td><td><code>den</code> (+n)</td></tr>
        <tr><td><b>Akkusativ</b></td><td><code>den</code></td><td><code>die</code></td><td><code>das</code></td><td><code>die</code></td></tr>
      </table>
      <p style="margin-top:12px;"><b>Неопределённый артикль (ein, eine, ein) и отрицание kein:</b></p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (m)</th><th>Жен. (f)</th><th>Сред. (n)</th><th>Мн. ч. (kein)</th></tr>
        <tr><td><b>Nominativ</b></td><td><code>ein / kein</code></td><td><code>eine / keine</code></td><td><code>ein / kein</code></td><td><code>keine</code></td></tr>
        <tr><td><b>Genitiv</b></td><td><code>eines / keines</code></td><td><code>einer / keiner</code></td><td><code>eines / keines</code></td><td><code>keiner</code></td></tr>
        <tr><td><b>Dativ</b></td><td><code>einem / keinem</code></td><td><code>einer / keiner</code></td><td><code>einem / keinem</code></td><td><code>keinen</code></td></tr>
        <tr><td><b>Akkusativ</b></td><td><code>einen / keinen</code></td><td><code>eine / keine</code></td><td><code>ein / kein</code></td><td><code>keine</code></td></tr>
      </table>
    `
  },
  {
    title: "5. Степени сравнения прилагательных и ИСКЛЮЧЕНИЯ",
    html: `
      <p>Образование степеней сравнения: <b>Positiv → Komparativ (<code>-er</code> + <code>als</code>) → Superlativ (<code>am ...-sten</code> или <code>der/die/das ...-ste</code>)</b>.</p>
      <ul class="rule-list">
        <li>Односложные прилагательные с гласными <code>a, o, u</code> получают умлаут: <code>alt → älter → am ältesten</code>, <code>jung → jünger → am jüngsten</code>.</li>
        <li>После <code>-d, -t, -s, -ß, -z</code> в превосходной степени добавляется <code>-esten</code>: <code>interessant → am interessantesten</code>.</li>
      </ul>
      <table class="rule-table">
        <tr><th>Positiv (начальная)</th><th>Komparativ (сравнит.)</th><th>Superlativ (превосх.)</th></tr>
        <tr><td><code>gut</code> (хороший)</td><td><code>besser</code></td><td><code>am besten / der beste</code></td></tr>
        <tr><td><code>viel</code> (много)</td><td><code>mehr</code></td><td><code>am meisten / die meisten</code></td></tr>
        <tr><td><code>gern</code> (охотно)</td><td><code>lieber</code></td><td><code>am liebsten</code></td></tr>
        <tr><td><code>hoch</code> (высокий)</td><td><code>höher</code></td><td><code>am höchsten / der höchste</code></td></tr>
        <tr><td><code>nah</code> (близкий)</td><td><code>näher</code></td><td><code>am nächsten / der nächste</code></td></tr>
      </table>
    `
  },
  {
    title: "6. Склонение прилагательных по падежам (3 полные таблицы)",
    html: `
      <p><b>1) Слабое склонение</b> (после определённого артикля <code>der, die, das, dieser, jeder, welcher</code>):</p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (der)</th><th>Жен. (die)</th><th>Сред. (das)</th><th>Мн. ч. (die)</th></tr>
        <tr><td><b>Nominativ</b></td><td><code>-e</code></td><td><code>-e</code></td><td><code>-e</code></td><td><code>-en</code></td></tr>
        <tr><td><b>Genitiv / Dativ</b></td><td><code>-en</code></td><td><code>-en</code></td><td><code>-en</code></td><td><code>-en</code></td></tr>
        <tr><td><b>Akkusativ</b></td><td><code>-en</code></td><td><code>-e</code></td><td><code>-e</code></td><td><code>-en</code></td></tr>
      </table>
      <p style="margin-top:12px;"><b>2) Смешанное склонение</b> (после <code>ein, kein, mein, dein, sein, unser, ihr</code>):</p>
      <table class="rule-table">
        <tr><th>Падеж</th><th>Муж. (ein)</th><th>Жен. (eine)</th><th>Сред. (ein)</th><th>Мн. ч. (meine)</th></tr>
        <tr><td><b>Nominativ</b></td><td><code>-er</code></td><td><code>-e</code></td><td><code>-es</code></td><td><code>-en</code></td></tr>
        <tr><td><b>Genitiv / Dativ</b></td><td><code>-en</code></td><td><code>-en</code></td><td><code>-en</code></td><td><code>-en</code></td></tr>
        <tr><td><b>Akkusativ</b></td><td><code>-en</code></td><td><code>-e</code></td><td><code>-es</code></td><td><code>-en</code></td></tr>
      </table>
      <p style="margin-top:12px;"><b>3) Сильное склонение</b> (без артикля — окончания как у <code>der/die/das</code>, кроме Genitiv m/n = <code>-en</code>):</p>
      <ul class="rule-list">
        <li><b>Nominativ:</b> <code>-er</code> (m), <code>-e</code> (f), <code>-es</code> (n), <code>-e</code> (Pl)</li>
        <li><b>Genitiv:</b> <code>-en</code> (m), <code>-er</code> (f), <code>-en</code> (n), <code>-er</code> (Pl)</li>
        <li><b>Dativ:</b> <code>-em</code> (m), <code>-er</code> (f), <code>-em</code> (n), <code>-en</code> (Pl)</li>
        <li><b>Akkusativ:</b> <code>-en</code> (m), <code>-e</code> (f), <code>-es</code> (n), <code>-e</code> (Pl)</li>
      </ul>
    `
  },
  {
    title: "7. Местоимения, предлоги и порядковые числительные",
    html: `
      <p><b>Личные местоимения (Nominativ — Dativ — Akkusativ):</b></p>
      <table class="rule-table">
        <tr><th>N (кто?)</th><th>D (кому?)</th><th>A (кого?)</th><th>N (кто?)</th><th>D (кому?)</th><th>A (кого?)</th></tr>
        <tr><td><code>ich</code></td><td><code>mir</code></td><td><code>mich</code></td><td><code>wir</code></td><td><code>uns</code></td><td><code>uns</code></td></tr>
        <tr><td><code>du</code></td><td><code>dir</code></td><td><code>dich</code></td><td><code>ihr</code> (вы)</td><td><code>euch</code></td><td><code>euch</code></td></tr>
        <tr><td><code>er / es</code></td><td><code>ihm</code></td><td><code>ihn / es</code></td><td><code>sie</code> (она/они)</td><td><code>ihr / ihnen</code></td><td><code>sie</code></td></tr>
      </table>
      <ul class="rule-list">
        <li><b>Предлоги с Dativ:</b> <code>mit, nach, aus, zu, von, bei, seit, gegenüber</code>.</li>
        <li><b>Предлоги с Akkusativ:</b> <code>durch, für, ohne, um, gegen, bis, entlang</code>.</li>
        <li><b>Двойное управление (in, an, auf, neben, hinter, über, unter, vor, zwischen):</b> вопрос <b>Wo?</b> (Где?) → <code>Dativ</code>; вопрос <b>Wohin?</b> (Куда?) → <code>Akkusativ</code>.</li>
        <li><b>Порядковые числительные:</b> от 1 до 19 добавляем <code>-te</code> (<code>der zweite</code>), от 20 и выше — <code>-ste</code> (<code>der zwanzigste</code>). Исключения: <code>der erste</code> (1-й), <code>der dritte</code> (3-й), <code>der siebte</code> (7-й), <code>der achte</code> (8-й).</li>
      </ul>
    `
  },
  {
    title: "8. Синтаксис: порядок слов и придаточные предложения",
    html: `
      <ul class="rule-list">
        <li><b>Прямой и обратный порядок:</b> спрягаемый глагол всегда стоит на <b>2-м месте</b>. Если на 1-м месте стоит время или место, подлежащее идёт после глагола: <code>Heute gehe ich ins Kino</code>.</li>
        <li><b>Союзы 0-й позиции (не меняют порядок слов):</b> <code>und, aber, oder, denn, sondern</code>.</li>
        <li><b>Придаточные предложения (dass, weil, wenn, als, nachdem, damit, ob):</b> спрягаемый глагол уходит в <b>самый конец</b>: <code>Ich lerne Deutsch, weil ich nach Berlin fahren möchte</code>.</li>
        <li><b>Разница als и wenn:</b> <code>als</code> ставится при однократном действии или периоде в прошлом (<code>Als ich sieben Jahre alt war...</code>); <code>wenn</code> — в настоящем, будущем или при многократном действии в прошлом.</li>
      </ul>
    `
  },
  {
    title: "9. Словообразование ФИПИ (№29–34): суффиксы и приставки",
    html: `
      <ul class="rule-list">
        <li><b>Отрицание:</b> приставка <code>un-</code> (<code>glücklich → unglücklich</code>, <code>möglich → unmöglich</code>).</li>
        <li><b>Суффиксы существительных:</b> от глаголов — <code>-ung</code> (<code>die Bildung</code>), <code>-er / -in</code> (<code>der Lehrer / die Lehrerin</code>); от прилагательных — <code>-heit</code> (<code>die Gesundheit</code>), <code>-keit</code> (<code>die Möglichkeit</code>); от существительных — <code>-schaft</code> (<code>die Freundschaft</code>).</li>
        <li><b>Суффиксы прилагательных:</b> <code>-ig</code> (<code>sonnig, windig</code>), <code>-lich</code> (<code>freundlich, täglich</code>), <code>-isch</code> (<code>russisch, schulisch</code>), <code>-los</code> («без» чего-то: <code>arbeitslos, wolkenlos</code>), <code>-bar / -sam</code> (<code>essbar, sparsam</code>).</li>
      </ul>
    `
  },
  {
    title: "10. Помощь по Аудированию ФИПИ (№1–11)",
    html: `
      <ul class="rule-list">
        <li><b>Задания 1–4 (Сопоставление):</b> до прослушивания выдели ключевые слова в утверждениях. Остерегайся слов-ловушек — правильный ответ обычно передаётся <b>синонимами</b>, а суть высказывания может поменяться после союза <code>aber</code>.</li>
        <li><b>Задания 6–11 (Заполнение анкеты — 1 слово):</b> в бланк вписывается строго <b>одно слово без артикля</b> (например: <code>Arzt</code>, а не <code>ein Arzt</code>).</li>
        <li><b>Числительные в №6–11:</b> все цифры и даты записываются <b>словами</b> (например: <code>fünfzehn</code>, <code>Montag</code>, <code>Sommer</code>).</li>
      </ul>
    `
  },
  {
    title: "11. Письмо другу (Задание №35): 6 шагов и связки",
    html: `
      <p><b>Объём:</b> 100–120 слов (строгие границы ФИПИ: <b>90–132 слова</b>). Если меньше 90 — ставят 0 баллов за всё письмо!</p>
      <ul class="rule-list">
        <li><b>1. Обращение (на отдельной строке, с запятой):</b><br><code>Lieber Max,</code> (к другу) / <code>Liebe Anna,</code> (к подруге). После запятой следующая строка начинается с маленькой буквы!</li>
        <li><b>2. Благодарность за письмо + ссылка на прошлые контакты:</b><br><code>vielen Dank für deine E-Mail. Ich habe mich sehr gefreut, wieder von dir zu hören.</code></li>
        <li><b>3. Переход к ответам на 3 вопроса друга (логические мостики):</b><br><code>In deiner E-Mail fragst du mich nach...</code> / <code>Gern beantworte ich deine Fragen.</code> / <code>Was ... angeht, so...</code> (Что касается..., то...).</li>
        <li><b>4. Фразы для выражения мнения и совета:</b><br><code>Meiner Meinung nach...</code> (По моему мнению...), <code>Ich finde, dass...</code>, <code>An deiner Stelle würde ich...</code> (На твоём месте я бы...).</li>
        <li><b>5. Завершение и надежда на будущие контакты (отдельный абзац):</b><br><code>Leider muss ich jetzt Schluss machen, weil ich noch Hausaufgaben machen muss. Schreib mir bald wieder!</code></li>
        <li><b>6. Прощальная фраза (на отдельной строке БЕЗ запятой!) и подпись:</b><br><code>Viele Grüße</code> / <code>Liebe Grüße</code> / <code>Bis bald</code><br><code>Sasha</code> (только твоё имя, <b>без точки</b> в конце!).</li>
      </ul>
    `
  },
  {
    title: "12. Устная часть (Задание 2 — Диалог-расспрос): клише ответов",
    html: `
      <p>В диалоге нужно ответить на 6 вопросов. Ответ должен быть <b>полным предложением</b> (нельзя отвечать одним словом <i>«Ja»</i> или <i>«Zwei»</i>!), на каждый ответ даётся 40 секунд:</p>
      <ul class="rule-list">
        <li><b>Как выиграть 2–3 секунды на обдумывание:</b><br><code>Das ist eine interessante Frage.</code> / <code>Ehrlich gesagt...</code> (Честно говоря...) / <code>Nun ja, ...</code></li>
        <li><b>Если спрашивают о предпочтениях («Was machst du gern?»):</b><br><code>Am liebsten + глагол...</code> (<code>Am liebsten höre ich Musik und treibe Sport.</code>).</li>
        <li><b>Если спрашивают «Warum?» (Почему?):</b><br>Используй <code>weil</code> (глагол в конец!) или <code>denn</code> (прямой порядок): <code>Ich lerne Deutsch, weil es mir Spaß macht.</code></li>
        <li><b>Если спрашивают совет («Was kannst du mir empfehlen?»):</b><br><code>Ich empfehle dir, ... zu + Infinitiv.</code> или <code>Du solltest unbedingt...</code></li>
        <li><b>Если не расслышал вопрос (можно переспросить 1 раз):</b><br><code>Entschuldigung, könnten Sie die Frage bitte wiederholen?</code></li>
      </ul>
    `
  },
  {
    title: "13. Устная часть (Задание 3 — Монолог): шаблон на 10–12 фраз",
    html: `
      <p>Нужно построить связный монолог на 1,5–2 минуты (10–12 фраз), раскрыть все 4 пункта плана (особенно 4-й пункт про <b>твоё отношение к теме</b>!) и использовать средства логической связи:</p>
      <ul class="rule-list">
        <li><b>1. Вступление (обязательно!):</b><br><code>Ich möchte jetzt über das Thema «...» sprechen. Dieses Thema ist heute sehr aktuell und wichtig für Jugendliche.</code></li>
        <li><b>2. Раскрытие 1-го и 2-го пунктов плана:</b><br><code>Zuerst möchte ich sagen, dass...</code> (Сначала я хочу сказать, что...)<br><code>Außerdem spielt ... eine große Rolle in meinem Leben.</code><br><code>Zum Beispiel...</code> (Например...)</li>
        <li><b>3. Раскрытие 3-го пункта плана:</b><br><code>Was ... betrifft, so möchte ich betonen, dass...</code> (Что касается..., то хочу подчеркнуть, что...)</li>
        <li><b>4. Раскрытие 4-го пункта (твоё отношение к теме — ловушка, за которую чаще всего снимают баллы!):</b><br><code>Persönlich finde ich ... sehr nützlich / spannend, weil...</code><br><code>Ich bin davon überzeugt, dass...</code> (Я убеждён в том, что...)</li>
        <li><b>5. Заключение (обязательно!):</b><br><code>Zusammenfassend möchte ich sagen, dass ... für jeden Menschen wichtig ist. Das ist alles, was ich zu diesem Thema sagen wollte. Vielen Dank fürs Zuhören!</code></li>
      </ul>
    `
  }
];
