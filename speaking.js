window.SPEAKING_TASK1_DATA = window.SPEAKING_TASK1_DATA || [];

(function initSpeakingTask1() {
  const escHtml = (s) => typeof window.esc === "function"
    ? window.esc(s)
    : String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

  const sayDE = (txt, rate = 0.95) => {
    if (typeof window.speakDE === "function" && rate === 0.95) {
      window.speakDE(txt);
      return;
    }
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = "de-DE";
    u.rate = rate;
    window.speechSynthesis.speak(u);
  };

  const norm = (w) => w.toLowerCase().replace(/[^a-zäöüß0-9]/g, "");

  let curIdx = 0;
  let phase = "idle";
  let secLeft = 90;
  let timerId = null;
  let recognition = null;
  let finalTranscript = "";
  let interimTranscript = "";

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 880;
      osc.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 250);
    } catch (e) {}
  }

  function fmtTime(s) {
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return m + ":" + sec;
  }

  function stopAll() {
    clearInterval(timerId);
    timerId = null;
    if (recognition) {
      try { recognition.onend = null; recognition.stop(); } catch (e) {}
      recognition = null;
    }
  }

  function startSpeech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    finalTranscript = "";
    interimTranscript = "";
    recognition = new SR();
    recognition.lang = "de-DE";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (e) => {
      interimTranscript = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const tr = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTranscript += " " + tr;
        else interimTranscript += tr;
      }
      const liveBox = document.getElementById("sp1-live");
      if (liveBox) {
        liveBox.textContent = (finalTranscript + " " + interimTranscript).trim() || "Слушаю немецкую речь...";
      }
    };

    recognition.onend = () => {
      if (phase === "record" && recognition) {
        try { recognition.start(); } catch (e) {}
      }
    };

    try { recognition.start(); } catch (e) {}
  }

  function finishReading() {
    stopAll();
    phase = "done";
    render();
  }

  function startRecordPhase() {
    stopAll();
    phase = "record";
    secLeft = 120;
    beep();
    startSpeech();
    render();
    timerId = setInterval(() => {
      secLeft--;
      const el = document.getElementById("sp1-timer");
      if (el) el.textContent = fmtTime(secLeft);
      if (secLeft <= 0) finishReading();
    }, 1000);
  }

  function startExamFlow() {
    stopAll();
    phase = "prep";
    secLeft = 90;
    finalTranscript = "";
    interimTranscript = "";
    render();
    timerId = setInterval(() => {
      secLeft--;
      const el = document.getElementById("sp1-timer");
      if (el) el.textContent = fmtTime(secLeft);
      if (secLeft <= 0) startRecordPhase();
    }, 1000);
  }

  function evaluateText(refText, spokenText) {
    const refTokens = refText.split(/\s+/).filter(Boolean);
    const spokenWords = spokenText.split(/\s+/).map(norm).filter(Boolean);
    let matchedCount = 0;
    let totalClean = 0;

    const htmlTokens = refTokens.map((tok) => {
      const clean = norm(tok);
      if (!clean) return escHtml(tok);
      totalClean++;
      const found = spokenWords.includes(clean);
      if (found) matchedCount++;
      const bg = found ? "rgba(34,197,94,0.22)" : "rgba(239,68,68,0.25)";
      const col = found ? "#4ade80" : "#f87171";
      return `<span class="sp1-word" data-w="${escHtml(clean)}" style="cursor:pointer;padding:2px 5px;border-radius:6px;background:${bg};color:${col};display:inline-block;margin:2px 1px;" title="Нажми, чтобы послушать">${escHtml(tok)}</span>`;
    });

    const pct = totalClean ? Math.round((matchedCount / totalClean) * 100) : 0;
    let fipi = "0 баллов (много ошибок или тишина)";
    if (pct >= 85) fipi = "2 балла ФИПИ (Отличное чтение!)";
    else if (pct >= 65) fipi = "1 балл ФИПИ (Есть неточности в произношении)";

    return { html: htmlTokens.join(" "), pct, fipi };
  }

  function render() {
    const root = document.getElementById("tab-speaking");
    if (!root) return;
    const list = window.SPEAKING_TASK1_DATA;
    if (!list.length) {
      root.innerHTML = `<div style="padding:20px;text-align:center;opacity:.8;">Загрузка текстов для чтения вслух...</div>`;
      return;
    }
    const item = list[curIdx] || list[0];
    const hasSR = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

    let statusHtml = "";
    if (phase === "prep") {
      statusHtml = `
        <div style="background:rgba(249,115,22,0.12);border:1px solid #f97316;border-radius:12px;padding:14px;margin:14px 0;text-align:center;">
          <div style="font-size:13px;color:#fb923c;font-weight:600;">ФАЗА 1: ПОДГОТОВКА (прочитайте текст про себя)</div>
          <div id="sp1-timer" style="font-size:32px;font-weight:800;margin:6px 0;color:#fff;">${fmtTime(secLeft)}</div>
          <button id="sp1-skip-prep" style="background:#f97316;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:600;cursor:pointer;">Я готов, начать запись сейчас →</button>
        </div>`;
    } else if (phase === "record") {
      statusHtml = `
        <div style="background:rgba(239,68,68,0.14);border:1px solid #ef4444;border-radius:12px;padding:14px;margin:14px 0;text-align:center;">
          <div style="font-size:13px;color:#f87171;font-weight:700;">● ИДЁТ ЗАПИСЬ — ЧИТАЙТЕ ТЕКСТ ВСЛУХ</div>
          <div id="sp1-timer" style="font-size:32px;font-weight:800;margin:6px 0;color:#fff;">${fmtTime(secLeft)}</div>
          <div id="sp1-live" style="font-size:13px;color:#cbd5e1;background:rgba(0,0,0,0.3);padding:8px;border-radius:8px;margin:8px 0;min-height:36px;">${escHtml((finalTranscript + " " + interimTranscript).trim() || "Говорите в микрофон по-немецки...")}</div>
          <button id="sp1-stop-rec" style="background:#ef4444;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-weight:600;cursor:pointer;">Завершить и проверить</button>
        </div>`;
    }

    let resultHtml = "";
    if (phase === "done") {
      const fullSpoken = (finalTranscript + " " + interimTranscript).trim();
      const ev = evaluateText(item.text, fullSpoken);
      resultHtml = `
        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:14px;margin-top:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="color:#f97316;font-size:15px;">Результат: ${ev.pct}% · ${ev.fipi}</strong>
            <span style="font-size:12px;opacity:.75;">Нажмите на любое слово, чтобы услышать его</span>
          </div>
          <div style="line-height:1.8;font-size:16px;padding:10px;background:rgba(0,0,0,0.25);border-radius:8px;">${ev.html}</div>
          ${!hasSR ? `<div style="color:#fbbf24;font-size:12px;margin-top:8px;">Ваш браузер не поддерживает авто-распознавание микрофона — прослушайте эталон ниже и оцените себя.</div>` : ""}
        </div>`;
    }

    root.innerHTML = `
      <div style="max-width:760px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h2 style="margin:0;font-size:18px;">Устная часть · Задание 1 (Чтение вслух)</h2>
            <div style="font-size:12px;opacity:.75;">Уровень ФИПИ · Подготовка 1:30 · Ответ 2:00 · Макс. 2 балла</div>
          </div>
          <select id="sp1-select" style="background:#1e293b;color:#fff;border:1px solid #334155;padding:8px 12px;border-radius:8px;font-size:14px;">
            ${list.map((v, i) => `<option value="${i}" ${i === curIdx ? "selected" : ""}>${escHtml(v.title)}</option>`).join("")}
          </select>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <button id="sp1-btn-exam" style="background:#f97316;color:#fff;border:none;padding:9px 14px;border-radius:8px;font-weight:600;cursor:pointer;">⏱ Экзамен (1:30 + 2:00)</button>
          <button id="sp1-btn-quick" style="background:#334155;color:#fff;border:none;padding:9px 14px;border-radius:8px;font-weight:600;cursor:pointer;">🎙 Читать сразу (без таймера)</button>
          <button id="sp1-btn-listen" style="background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;padding:9px 14px;border-radius:8px;font-weight:600;cursor:pointer;">🔊 Эталон (1.0x)</button>
          <button id="sp1-btn-slow" style="background:#1e293b;color:#a78bfa;border:1px solid #a78bfa;padding:9px 14px;border-radius:8px;font-weight:600;cursor:pointer;">🐢 Медленно (0.8x)</button>
        </div>

        ${statusHtml}

        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px;font-size:17px;line-height:1.75;">
          ${escHtml(item.text)}
        </div>

        ${item.tips ? `<div style="margin-top:10px;font-size:13px;color:#94a3b8;">💡 <b>Сложные слова и числительные:</b> ${escHtml(item.tips)}</div>` : ""}

        ${resultHtml}
      </div>
    `;

    root.querySelector("#sp1-select")?.addEventListener("change", (e) => {
      stopAll();
      curIdx = Number(e.target.value) || 0;
      phase = "idle";
      render();
    });

    root.querySelector("#sp1-btn-exam")?.addEventListener("click", startExamFlow);
root.querySelector("#sp1-btn-quick")?.addEventListener("click", startRecordPhase);
root.querySelector("#sp1-btn-listen")?.addEventListener("click", () => sayDE(item.text, 0.95));
root.querySelector("#sp1-btn-slow")?.addEventListener("click", () => sayDE(item.text, 0.78));
root.querySelector("#sp1-skip-prep")?.addEventListener("click", startRecordPhase);
root.querySelector("#sp1-stop-rec")?.addEventListener("click", finishReading);
root.querySelectorAll(".sp1-word").forEach(el => {
el.addEventListener("click", () => sayDE(el.getAttribute("data-w"), 0.85));
});
}
window.renderSpeakingTab = render;
if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", render);
} else {
render();
}
})();
window.SPEAKING_TASK1_DATA.push(
  {
    title: "Вариант 1: Die Erfindung des Buchdrucks (Книгопечатание)",
    text: "Bis zum 15. Jahrhundert mussten alle Bücher mühsam mit der Hand abgeschrieben werden. Deshalb waren Bücher sehr teuer und nur wenige Menschen konnten lesen. Im Jahr 1450 erfand Johannes Gutenberg in Mainz den modernen Buchdruck mit beweglichen Metallbuchstaben. Mithilfe seiner Druckerpresse konnte man plötzlich viele Seiten an einem Tag drucken. Diese Erfindung veränderte die ganze Welt und machte Wissen für alle zugänglich.",
    tips: "15. Jahrhundert → fünfzehnten Jahrhundert; 1450 → vierzehnhundertfünfzig; zugänglich [цу-гэнг-лих] — доступный."
  },
  {
    title: "Вариант 2: Das Fahrrad als Alltagstransport (Велосипед)",
    text: "In vielen deutschen Städten ist das Fahrrad das beliebteste Verkehrsmittel für den Alltag. Besonders Schüler und Studenten fahren bei jedem Wetter mit dem Rad zur Schule oder zur Universität. In Städten wie Münster gibt es breite Fahrradwege und spezielle Ampeln für Radfahrer. Radfahren ist nicht nur gesund und billig, sondern schützt auch die Umwelt, weil es keine Abgase produziert.",
    tips: "Verkehrsmittel [фер-кэрс-мит-тэль] — транспортное средство; Umwelt [ум-вельт] — окружающая среда; Abgase — выхлопные газы."
  },
  {
    title: "Вариант 3: Warum ist Schlaf so wichtig? (Польза сна)",
    text: "Viele Jugendliche gehen abends spät ins Bett, weil sie lange am Smartphone sitzen. Morgens sind sie dann müde und können sich im Unterricht kaum konzentrieren. Wissenschaftler sagen, dass Schüler zwischen vierzehn und siebzehn Jahren mindestens acht bis neun Stunden Schlaf brauchen. Während wir schlafen, erholt sich unser Körper und das Gehirn speichert neue Informationen im Gedächtnis.",
    tips: "Wissenschaftler [ви-сэн-шафт-лер] — учёные; Gehirn — мозг; Gedächtnis [ге-дэхт-нис] — память."
  },
  {
    title: "Вариант 4: Der Berliner Zoo (Берлинский зоопарк)",
    text: "Der Zoologische Garten Berlin wurde im Jahr 1844 eröffnet und ist der älteste Zoo Deutschlands. Er liegt mitten im Zentrum der Hauptstadt direkt neben dem großen Park Tiergarten. Heute leben dort rund zwanzigtausend Tiere aus fast eintausendzweihundert verschiedenen Arten. Besonders berühmt sind die Großen Pandas, die jedes Jahr Millionen Besucher aus vielen Ländern anziehen.",
    tips: "1844 → achtzehnhundertvierundvierzig; 20 000 → zwanzigtausend; 1200 → eintausendzweihundert."
  },
  {
    title: "Вариант 5: Mülltrennung und Umweltschutz (Сортировка мусора)",
    text: "Deutschland ist weltweit bekannt für sein strenges System der Mülltrennung. Vor fast jedem Wohnhaus stehen bunte Mülltonnen für verschiedene Abfälle. Papier und Karton kommen in die blaue Tonne, während Verpackungen aus Plastik und Metall in die gelbe Tonne gehören. Biomüll wird in der braunen Tonne gesammelt und zu Kompost verarbeitet. So werden wertvolle Rohstoffe gespart.",
    tips: "Mülltrennung — сортировка мусора; Verpackungen [фер-пак-унг-эн] — упаковки; Rohstoffe — сырьё."
  },
  {
    title: "Вариант 6: Die Zugspitze – Deutschlands höchster Berg (Цугшпитце)",
    text: "Im Süden Deutschlands, an der Grenze zu Österreich, liegen die bayerischen Alpen. Dort befindet sich die Zugspitze, der höchste Berg des Landes. Sie ist genau 2.962 Meter hoch. Vom Gipfel aus hat man bei klarem Wetter einen fantastischen Blick auf über vierhundert Berggipfel. Eine moderne Seilbahn bringt die Touristen in nur zehn Minuten bequem nach oben.",
    tips: "2.962 → zweitausendneunhundertzweiundsechzig; Österreich [ёс-тер-райх] — Австрия; Seilbahn — канатная дорога."
  },
  {
    title: "Вариант 7: Lesen im digitalen Zeitalter (Чтение в цифровую эпоху)",
    text: "Heute nutzen immer mehr Menschen elektronische Bücher oder Hörbücher, besonders auf langen Reisen. Ein E-Book-Reader ist sehr leicht und bietet Platz für Tausende Romane. Trotzdem zeigen aktuelle Umfragen, dass viele Jugendliche in Deutschland immer noch gedruckte Bücher bevorzugen. Sie mögen den Geruch von Papier und sammeln ihre Lieblingsbücher gern im eigenen Regal.",
    tips: "Zeitalter [цайт-аль-тер] — эпоха; bevorzugen [бе-фор-цу-ген] — предпочитать; Geruch — запах."
  },
  {
    title: "Вариант 8: Die Brüder Grimm und ihre Märchen (Братья Гримм)",
    text: "Fast jedes Kind auf der Welt kennt bekannte Märchen wie Rotkäppchen, Aschenputtel oder Hänsel und Gretel. Gesammelt und aufgeschrieben haben diese Geschichten die Brüder Jacob und Wilhelm Grimm vor über zweihundert Jahren. Sie reisten durch ganz Deutschland und hörten genau zu, wenn ältere Menschen alte Volksmärchen erzählten. Außerdem arbeiteten sie am größten deutschen Wörterbuch.",
    tips: "Rotkäppchen [рот-кэп-хен] — Красная Шапочка; Aschenputtel — Золушка; Wörterbuch — словарь."
  },
  {
    title: "Вариант 9: Fußball als Volkssport (Футбол в Германии)",
    text: "Fußball ist ohne Zweifel die beliebteste Sportart in Deutschland. Millionen Menschen spielen selbst in einem Sportverein oder schauen am Wochenende die Spiele der Bundesliga im Stadion und im Fernsehen. Die deutsche Nationalmannschaft gehört zu den erfolgreichsten Teams der Welt und hat schon viermal die Weltmeisterschaft gewonnen. Für viele Fans ist der Stadionbesuch ein echtes Erlebnis.",
    tips: "Zweifel [цвай-фель] — сомнение; Nationalmannschaft — национальная сборная; Weltmeisterschaft — чемпионат мира."
  },
  {
    title: "Вариант 10: Ferienjobs für Jugendliche (Подработка на каникулах)",
    text: "Viele Schüler in Deutschland nutzen die langen Sommerferien, um eigenes Geld zu verdienen. Ab dem Alter von fünfzehn Jahren dürfen Jugendliche bis zu vier Wochen pro Jahr arbeiten. Beliebte Ferienjobs sind das Austragen von Zeitungen, die Arbeit im Eiscafé oder Nachhilfe für jüngere Schüler. Dabei sammeln junge Menschen erste praktische Erfahrungen für ihren späteren Beruf.",
    tips: "fünfzehn [фюнф-цэн] — пятнадцать; Nachhilfe — репетиторство; Erfahrungen — опыт."
  }
);

if (typeof window.renderSpeakingTab === "function") {
  window.renderSpeakingTab();
}
