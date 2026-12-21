/* ======================================================
   تحدي الأسئلة الدينية / Islamic Trivia Challenge
   منطق اللعبة + دعم اللغتين العربية والإنجليزية
   ====================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "deen_quiz_progress_v1";
  const SETTINGS_KEY = "deen_quiz_settings_v1";
  const APP_URL = "https://ramyelshabory.github.io/islamic-quiz-game/";

  // ---------- قاموس الترجمة (واجهة المستخدم) ----------
  const I18N = {
    ar: {
      dir: "rtl",
      htmlLang: "ar",
      homeTitle: "تحدي الإيمان",
      homeSubtitle: "اختبر معلوماتك في قصص الأنبياء، فقه العبادات، والقرآن الكريم",
      btnStart: "ابدأ التحدي",
      btnStats: "إحصائياتي",
      btnSettings: "الإعدادات",
      homeFooter: "نسخة ١٫٠",
      categoriesTitle: "اختر التصنيف",
      levelsTitleDefault: "اختر المستوى",
      labelScore: "النقاط:",
      btnNext: "السؤال التالي",
      btnShowResult: "عرض النتيجة",
      btnQuitConfirm: "هل تريد إنهاء الجولة الحالية؟ لن يتم احتساب النتيجة.",
      resultTitles: {
        excellent: "ممتاز! 🎉",
        great: "أحسنت! 👏",
        good: "جيد، حاول تتحسن 💪",
        poor: "تحتاج مراجعة أكثر 📚",
      },
      reviewHeading: "مراجعة الأخطاء:",
      reviewPerfect: "إجابات كاملة بدون أخطاء! 🌟",
      yourAnswer: "إجابتك:",
      correctAnswer: "الصحيح:",
      btnRetry: "إعادة المحاولة",
      btnToLevels: "تغيير المستوى",
      btnToHome: "الرئيسية",
      btnShareResult: "📤 شارك نتيجتك على واتساب",
      btnShareQuestion: "مشاركة السؤال",
      shareResultLine1: "حصلت على {score}/{total} ({pct}٪) في تحدي الإيمان! 🕌",
      shareResultLine2: "التصنيف: {cat} - المستوى: {lvl}",
      shareChallenge: "تقدر تتحداني؟ جرّب التطبيق:",
      shareQuestionIntro: "🕌 سؤال من تحدي الإيمان - جرّب تجاوب صح:",
      shareQuestionOutro: "التطبيق من هنا:",
      statsTitle: "إحصائياتي",
      statsEmpty: "لم تلعب أي جولة بعد.<br>ابدأ التحدي الآن لتظهر إحصائياتك هنا!",
      statRounds: "عدد الجولات الملعوبة",
      statCorrect: "إجمالي الإجابات الصحيحة",
      statAccuracy: "نسبة الدقة الإجمالية",
      notPlayedYet: "لم تُلعب بعد",
      settingsTitle: "الإعدادات",
      labelLanguage: "اللغة",
      labelSound: "المؤثرات الصوتية",
      labelRoundSize: "عدد أسئلة الجولة الواحدة",
      btnResetProgress: "إعادة تعيين كل التقدم",
      settingsNote: "تحدي الإيمان © 2026",
      confirmReset: "سيتم حذف كل تقدمك وإحصائياتك المحفوظة. متابعة؟",
      resetDone: "تم إعادة التعيين.",
      noQuestions: "لا توجد أسئلة بعد في هذا المستوى.",
      loadError: "تعذر تحميل الأسئلة. تأكد من الاتصال وأعد المحاولة.",
      letters: ["أ", "ب", "ج", "د"],
    },
    en: {
      dir: "ltr",
      htmlLang: "en",
      homeTitle: "Iman Challenge",
      homeSubtitle: "Test your knowledge of the Prophets' stories, Islamic jurisprudence, and the Holy Quran",
      btnStart: "Start Challenge",
      btnStats: "My Stats",
      btnSettings: "Settings",
      homeFooter: "Version 1.0",
      categoriesTitle: "Choose a Category",
      levelsTitleDefault: "Choose a Level",
      labelScore: "Score:",
      btnNext: "Next Question",
      btnShowResult: "Show Result",
      btnQuitConfirm: "End this round? Your score won't be saved.",
      resultTitles: {
        excellent: "Excellent! 🎉",
        great: "Well done! 👏",
        good: "Good, keep improving 💪",
        poor: "Needs more review 📚",
      },
      reviewHeading: "Review your mistakes:",
      reviewPerfect: "Perfect score, no mistakes! 🌟",
      yourAnswer: "Your answer:",
      correctAnswer: "Correct:",
      btnRetry: "Retry",
      btnToLevels: "Change Level",
      btnToHome: "Home",
      btnShareResult: "📤 Share your score on WhatsApp",
      btnShareQuestion: "Share question",
      shareResultLine1: "I scored {score}/{total} ({pct}%) in Iman Challenge! 🕌",
      shareResultLine2: "Category: {cat} - Level: {lvl}",
      shareChallenge: "Think you can beat me? Try the app:",
      shareQuestionIntro: "🕌 A question from Iman Challenge - can you get it right?",
      shareQuestionOutro: "Get the app here:",
      statsTitle: "My Stats",
      statsEmpty: "You haven't played any round yet.<br>Start the challenge now to see your stats here!",
      statRounds: "Rounds played",
      statCorrect: "Total correct answers",
      statAccuracy: "Overall accuracy",
      notPlayedYet: "Not played yet",
      settingsTitle: "Settings",
      labelLanguage: "Language",
      labelSound: "Sound Effects",
      labelRoundSize: "Questions per round",
      btnResetProgress: "Reset All Progress",
      settingsNote: "Iman Challenge © 2026",
      confirmReset: "This will delete all your saved progress and stats. Continue?",
      resetDone: "Progress has been reset.",
      noQuestions: "No questions available yet for this level.",
      loadError: "Could not load the questions. Check your connection and try again.",
      letters: ["A", "B", "C", "D"],
    },
  };

  const CATEGORY_META = {
    prophets: {
      ar: { name: "قصص الأنبياء", desc: "رحلة مع أنبياء الله ورسله وقصصهم في القرآن" },
      en: { name: "Stories of the Prophets", desc: "A journey through the Prophets of Allah and their stories in the Quran" },
      emoji: "📖",
      accent: "linear-gradient(135deg, var(--green-700), var(--green-900))",
    },
    fiqh: {
      ar: { name: "فقه العبادات", desc: "أحكام الصلاة والصيام والزكاة والحج والطهارة" },
      en: { name: "Fiqh of Worship", desc: "Rulings on prayer, fasting, zakat, hajj, and purification" },
      emoji: "🕌",
      accent: "linear-gradient(135deg, var(--gold-300), var(--gold-500))",
    },
    quran: {
      ar: { name: "القرآن الكريم", desc: "أسماء السور، علوم القرآن، والقصص القرآني" },
      en: { name: "The Holy Quran", desc: "Surah names, Quranic sciences, and Quranic narratives" },
      emoji: "🌙",
      accent: "linear-gradient(135deg, #1e6f8a, #123c4a)",
    },
  };
  // خريطة الاسم العربي للتصنيف (كما في ملفات CSV الأصلية) إلى المعرّف الداخلي
  const CATEGORY_AR_TO_ID = {
    "قصص الأنبياء": "prophets",
    "فقه العبادات": "fiqh",
    "القرآن الكريم": "quran",
  };

  const LEVEL_ORDER = ["basic", "intermediate", "advanced", "hard"];
  const LEVEL_META = {
    basic: { ar: "أساسي", en: "Basic", cls: "l1", sub: { ar: "مناسب للمبتدئين", en: "Great for beginners" } },
    intermediate: { ar: "متوسط", en: "Intermediate", cls: "l2", sub: { ar: "يحتاج معرفة أعمق", en: "Needs deeper knowledge" } },
    advanced: { ar: "متقدم", en: "Advanced", cls: "l3", sub: { ar: "للمتمكنين", en: "For the well-versed" } },
    hard: { ar: "صعب", en: "Hard", cls: "l4", sub: { ar: "تحدٍ حقيقي!", en: "A real challenge!" } },
  };
  const LEVEL_AR_TO_ID = { "أساسي": "basic", "متوسط": "intermediate", "متقدم": "advanced", "صعب": "hard" };

  let ALL_QUESTIONS = [];
  let lang = "ar";
  let state = {
    category: null, // id: prophets/fiqh/quran
    level: null,     // id: basic/intermediate/advanced/hard
    roundQuestions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    wrongReview: [],
  };

  let settings = loadSettings();
  let progress = loadProgress();
  lang = settings.lang || "ar";

  function t(key) { return I18N[lang][key]; }

  // ---------- تخزين محلي ----------
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
  }
  function loadSettings() {
    try {
      return Object.assign({ sound: true, roundSize: 10, lang: "ar" }, JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {});
    } catch (e) { return { sound: true, roundSize: 10, lang: "ar" }; }
  }
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }

  // ---------- أدوات مساعدة ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function toLocaleDigits(n) {
    if (lang !== "ar") return String(n);
    const map = { "0":"٠","1":"١","2":"٢","3":"٣","4":"٤","5":"٥","6":"٦","7":"٧","8":"٨","9":"٩" };
    return String(n).replace(/[0-9]/g, (d) => map[d]);
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    window.scrollTo(0, 0);
  }

  let audioCtx = null;
  function beep(type) {
    if (!settings.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.connect(g); g.connect(audioCtx.destination);
      o.type = "sine";
      if (type === "correct") { o.frequency.value = 880; g.gain.value = 0.08; }
      else { o.frequency.value = 180; g.gain.value = 0.09; }
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
      o.stop(audioCtx.currentTime + 0.26);
    } catch (e) {}
  }

  // ---------- المشاركة على واتساب ----------
  function fillTemplate(str, vars) {
    return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
  }

  function shareOnWhatsApp(text) {
    const url = "https://wa.me/?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener");
  }

  function shareCurrentResult(score, total, pct) {
    const catMeta = CATEGORY_META[state.category];
    const lvlMeta = LEVEL_META[state.level];
    const line1 = fillTemplate(t("shareResultLine1"), { score: toLocaleDigits(score), total: toLocaleDigits(total), pct: toLocaleDigits(pct) });
    const line2 = fillTemplate(t("shareResultLine2"), { cat: catMeta ? catMeta[lang].name : "", lvl: lvlMeta ? lvlMeta[lang] : "" });
    const text = `${line1}\n${line2}\n\n${t("shareChallenge")}\n${APP_URL}`;
    shareOnWhatsApp(text);
  }

  function shareCurrentQuestion() {
    const item = state.roundQuestions[state.currentIndex];
    if (!item) return;
    const letters = t("letters");
    const optionLines = item.options
      .map((o, i) => `${letters[i]}) ${o.opt[lang]}`)
      .join("\n");
    const text = `${t("shareQuestionIntro")}\n\n"${item.q.q[lang]}"\n\n${optionLines}\n\n${t("shareQuestionOutro")}\n${APP_URL}`;
    shareOnWhatsApp(text);
  }

  // ---------- تأثير الاحتفال عند ٣ نجوم ----------
  function launchConfetti() {
    const box = document.getElementById("confetti");
    if (!box) return;
    box.innerHTML = "";
    const pieces = ["✨", "🌟", "🎉", "⭐"];
    for (let i = 0; i < 18; i++) {
      const span = document.createElement("span");
      span.className = "confetti-piece";
      span.textContent = pieces[i % pieces.length];
      span.style.left = Math.random() * 100 + "%";
      span.style.animationDelay = Math.random() * 0.6 + "s";
      span.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
      box.appendChild(span);
    }
  }

  // ---------- تحميل الأسئلة ----------
  function loadQuestions() {
    return fetch("questions.json")
      .then((r) => r.json())
      .then((data) => { ALL_QUESTIONS = data; })
      .catch((err) => {
        console.error("Failed to load question bank", err);
        document.getElementById("category-list").innerHTML =
          `<p style="text-align:center;color:#c0392b;padding:20px;">${t("loadError")}</p>`;
      });
  }

  function questionsFor(catId, lvlId) {
    return ALL_QUESTIONS.filter((q) => q.cat === catId && q.lvl === lvlId);
  }

  // ---------- تطبيق الترجمة على العناصر الثابتة ----------
  function applyStaticI18N() {
    document.documentElement.setAttribute("dir", t("dir"));
    document.documentElement.setAttribute("lang", t("htmlLang"));

    setText("home-title", t("homeTitle"));
    setText("home-subtitle", t("homeSubtitle"));
    setText("btn-start", t("btnStart"));
    setText("btn-stats", t("btnStats"));
    setText("btn-settings", t("btnSettings"));
    setText("home-footer", t("homeFooter"));
    setText("categories-title", t("categoriesTitle"));
    setText("label-score", t("labelScore"));
    setText("btn-retry", t("btnRetry"));
    setText("btn-to-levels", t("btnToLevels"));
    setText("btn-to-home", t("btnToHome"));
    setText("btn-share-result", t("btnShareResult"));
    setText("stats-title", t("statsTitle"));
    setText("settings-title", t("settingsTitle"));
    setText("label-language", t("labelLanguage"));
    setText("label-sound", t("labelSound"));
    setText("label-round-size", t("labelRoundSize"));
    setText("btn-reset-progress", t("btnResetProgress"));
    setText("settings-note", t("settingsNote"));
    updateRoundSizeOptions();

    document.querySelectorAll(".lang-switch button, .lang-switch-inline button").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    // إذا كانت شاشة التصنيفات/المستويات ظاهرة، أعد رسمها باللغة الجديدة
    if (document.getElementById("screen-categories").classList.contains("active")) renderCategories();
    if (document.getElementById("screen-levels").classList.contains("active") && state.category) renderLevels(state.category);
    if (document.getElementById("screen-stats").classList.contains("active")) renderStats();
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function updateRoundSizeOptions() {
    const select = document.getElementById("select-round-size");
    if (!select) return;
    const current = select.value;
    Array.from(select.options).forEach((opt) => {
      opt.textContent = toLocaleDigits(opt.value);
    });
    select.value = current;
  }

  function setLang(newLang) {
    if (newLang !== "ar" && newLang !== "en") return;
    lang = newLang;
    settings.lang = newLang;
    saveSettings();
    applyStaticI18N();
  }

  // ---------- شاشة التصنيفات ----------
  function renderCategories() {
    const catIds = [...new Set(ALL_QUESTIONS.map((q) => q.cat))];
    const list = document.getElementById("category-list");
    list.innerHTML = "";
    catIds.forEach((catId) => {
      const meta = CATEGORY_META[catId];
      if (!meta) return;
      const info = meta[lang];
      const div = document.createElement("div");
      div.className = "cat-card";
      div.innerHTML = `
        <div class="cat-emoji" style="background:${meta.accent}">${meta.emoji}</div>
        <div class="cat-info"><h3>${info.name}</h3><p>${info.desc}</p></div>
        <div class="cat-arrow">‹</div>`;
      div.addEventListener("click", () => {
        state.category = catId;
        renderLevels(catId);
        showScreen("screen-levels");
      });
      list.appendChild(div);
    });
  }

  // ---------- شاشة المستويات ----------
  function renderLevels(catId) {
    const catMeta = CATEGORY_META[catId];
    document.getElementById("levels-title").textContent = catMeta ? catMeta[lang].name : t("levelsTitleDefault");
    const list = document.getElementById("level-list");
    list.innerHTML = "";
    LEVEL_ORDER.forEach((lvlId, idx) => {
      const meta = LEVEL_META[lvlId];
      const key = progressKey(catId, lvlId);
      const best = progress[key];
      const starsText = best ? "★".repeat(best.stars) + "☆".repeat(3 - best.stars) : t("notPlayedYet");
      const div = document.createElement("div");
      div.className = "lvl-card";
      div.innerHTML = `
        <div class="lvl-left">
          <div class="lvl-badge ${meta.cls}">${toLocaleDigits(idx + 1)}</div>
          <div>
            <div class="lvl-name">${meta[lang]}</div>
            <div class="lvl-sub">${meta.sub[lang]}</div>
          </div>
        </div>
        <div class="lvl-stars">${starsText}</div>`;
      div.addEventListener("click", () => startQuiz(catId, lvlId));
      list.appendChild(div);
    });
  }

  function progressKey(catId, lvlId) { return catId + "||" + lvlId; }

  // ---------- بدء جولة أسئلة ----------
  function startQuiz(catId, lvlId) {
    const pool = questionsFor(catId, lvlId);
    if (pool.length === 0) {
      alert(t("noQuestions"));
      return;
    }
    const roundSize = Math.min(settings.roundSize, pool.length);
    const picked = shuffle(pool).slice(0, roundSize);

    state.category = catId;
    state.level = lvlId;
    state.roundQuestions = picked.map((q) => {
      const optionsWithFlag = q.options.map((opt, i) => ({ opt, correct: i === q.ans }));
      return { q, options: shuffle(optionsWithFlag) };
    });
    state.currentIndex = 0;
    state.score = 0;
    state.wrongReview = [];

    showScreen("screen-quiz");
    renderQuestion();
  }

  // ---------- عرض سؤال ----------
  function renderQuestion() {
    const total = state.roundQuestions.length;
    const idx = state.currentIndex;
    const item = state.roundQuestions[idx];
    const catMeta = CATEGORY_META[state.category];
    const lvlMeta = LEVEL_META[state.level];

    document.getElementById("question-meta").textContent = `${catMeta[lang].name} · ${lvlMeta[lang]}`;
    document.getElementById("question-text").textContent = item.q.q[lang];
    document.getElementById("progress-text").textContent =
      `${toLocaleDigits(idx + 1)} / ${toLocaleDigits(total)}`;
    document.getElementById("progress-fill").style.width = `${(idx / total) * 100}%`;
    document.getElementById("live-score").textContent = toLocaleDigits(state.score);

    const optionsList = document.getElementById("options-list");
    optionsList.innerHTML = "";
    const letters = t("letters");
    item.options.forEach((o, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.style.animationDelay = (i * 0.07) + "s";
      btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${o.opt[lang]}</span>`;
      btn.addEventListener("click", () => selectAnswer(btn, o, item));
      optionsList.appendChild(btn);
    });

    state.answered = false;
    document.getElementById("btn-next").disabled = true;
    document.getElementById("btn-next").textContent = idx === total - 1 ? t("btnShowResult") : t("btnNext");
  }

  function selectAnswer(btn, o, item) {
    if (state.answered) return;
    state.answered = true;

    const allBtns = document.querySelectorAll(".option-btn");
    allBtns.forEach((b) => b.classList.add("disabled"));

    if (o.correct) {
      btn.classList.add("correct");
      state.score++;
      beep("correct");
    } else {
      btn.classList.add("wrong");
      beep("wrong");
      item.options.forEach((opt, i) => { if (opt.correct) allBtns[i].classList.add("correct"); });
      state.wrongReview.push({
        q: item.q.q[lang],
        correct: item.options.find((opt) => opt.correct).opt[lang],
        chosen: o.opt[lang],
      });
    }
    allBtns.forEach((b, i) => { if (!item.options[i].correct && b !== btn) b.classList.add("dim"); });

    document.getElementById("live-score").textContent = toLocaleDigits(state.score);
    document.getElementById("btn-next").disabled = false;
  }

  function nextQuestion() {
    if (!state.answered) return;
    state.currentIndex++;
    if (state.currentIndex >= state.roundQuestions.length) finishQuiz();
    else renderQuestion();
  }

  // ---------- إنهاء الجولة وعرض النتيجة ----------
  function finishQuiz() {
    const total = state.roundQuestions.length;
    const score = state.score;
    const pct = Math.round((score / total) * 100);
    let stars = 1;
    if (pct >= 90) stars = 3;
    else if (pct >= 70) stars = 2;
    else if (pct < 40) stars = 0;

    const key = progressKey(state.category, state.level);
    const prevBest = progress[key];
    if (!prevBest || pct > prevBest.pct) {
      progress[key] = { pct, stars, lastScore: score, lastTotal: total, playedAt: Date.now() };
      saveProgress();
    }
    progress.__totalGames = (progress.__totalGames || 0) + 1;
    progress.__totalCorrect = (progress.__totalCorrect || 0) + score;
    progress.__totalAnswered = (progress.__totalAnswered || 0) + total;
    saveProgress();

    document.getElementById("result-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    if (stars === 3) launchConfetti();
    else { const box = document.getElementById("confetti"); if (box) box.innerHTML = ""; }
    const titles = t("resultTitles");
    document.getElementById("result-title").textContent =
      pct >= 90 ? titles.excellent : pct >= 70 ? titles.great : pct >= 40 ? titles.good : titles.poor;
    document.getElementById("result-score").textContent = `${toLocaleDigits(score)} / ${toLocaleDigits(total)}`;
    document.getElementById("result-percent").textContent = `${toLocaleDigits(pct)}${lang === "ar" ? "٪" : "%"}`;

    const reviewWrap = document.getElementById("review-wrap");
    reviewWrap.innerHTML = "";
    if (state.wrongReview.length > 0) {
      const heading = document.createElement("div");
      heading.style.fontWeight = "700";
      heading.style.marginBottom = "6px";
      heading.textContent = t("reviewHeading");
      reviewWrap.appendChild(heading);
      state.wrongReview.forEach((r) => {
        const div = document.createElement("div");
        div.className = "review-item";
        div.innerHTML = `
          <div class="review-q">${r.q}</div>
          <div class="review-wrong">${t("yourAnswer")} ${r.chosen}</div>
          <div class="review-correct">${t("correctAnswer")} ${r.correct}</div>`;
        reviewWrap.appendChild(div);
      });
    } else {
      reviewWrap.innerHTML = `<p style="text-align:center;">${t("reviewPerfect")}</p>`;
    }

    showScreen("screen-result");
  }

  // ---------- شاشة الإحصائيات ----------
  function renderStats() {
    const body = document.getElementById("stats-body");
    const keys = Object.keys(progress).filter((k) => !k.startsWith("__"));
    if (keys.length === 0) {
      body.innerHTML = `<div class="stats-empty">${t("statsEmpty")}</div>`;
      return;
    }
    const totalGames = progress.__totalGames || 0;
    const totalCorrect = progress.__totalCorrect || 0;
    const totalAnswered = progress.__totalAnswered || 0;
    const overallPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const pctSign = lang === "ar" ? "٪" : "%";

    let html = `
      <div class="stat-row"><span class="stat-label">${t("statRounds")}</span><span class="stat-value">${toLocaleDigits(totalGames)}</span></div>
      <div class="stat-row"><span class="stat-label">${t("statCorrect")}</span><span class="stat-value">${toLocaleDigits(totalCorrect)} / ${toLocaleDigits(totalAnswered)}</span></div>
      <div class="stat-row"><span class="stat-label">${t("statAccuracy")}</span><span class="stat-value">${toLocaleDigits(overallPct)}${pctSign}</span></div>
      <div style="height:8px;"></div>`;

    keys.forEach((key) => {
      const [catId, lvlId] = key.split("||");
      const p = progress[key];
      const catMeta = CATEGORY_META[catId];
      const lvlMeta = LEVEL_META[lvlId];
      if (!catMeta || !lvlMeta) return;
      html += `
        <div class="stat-row">
          <span class="stat-label">${catMeta[lang].name} — ${lvlMeta[lang]}</span>
          <span class="stat-value">${"★".repeat(p.stars)}${"☆".repeat(3 - p.stars)} (${toLocaleDigits(p.pct)}${pctSign})</span>
        </div>`;
    });
    body.innerHTML = html;
  }

  // ---------- ربط الأحداث ----------
  function bindEvents() {
    document.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => showScreen(btn.getAttribute("data-go")));
    });

    document.getElementById("btn-start").addEventListener("click", () => {
      renderCategories();
      showScreen("screen-categories");
    });
    document.getElementById("btn-stats").addEventListener("click", () => {
      renderStats();
      showScreen("screen-stats");
    });
    document.getElementById("btn-settings").addEventListener("click", () => {
      document.getElementById("toggle-sound").checked = settings.sound;
      document.getElementById("select-round-size").value = String(settings.roundSize);
      showScreen("screen-settings");
    });

    document.getElementById("btn-next").addEventListener("click", nextQuestion);

    document.getElementById("btn-quit").addEventListener("click", () => {
      if (confirm(t("btnQuitConfirm"))) showScreen("screen-home");
    });

    document.getElementById("btn-retry").addEventListener("click", () => startQuiz(state.category, state.level));
    document.getElementById("btn-share-result").addEventListener("click", () => {
      const total = state.roundQuestions.length;
      const pct = Math.round((state.score / total) * 100);
      shareCurrentResult(state.score, total, pct);
    });
    document.getElementById("btn-share-question").addEventListener("click", shareCurrentQuestion);
    document.getElementById("btn-to-levels").addEventListener("click", () => {
      renderLevels(state.category);
      showScreen("screen-levels");
    });
    document.getElementById("btn-to-home").addEventListener("click", () => showScreen("screen-home"));

    document.getElementById("toggle-sound").addEventListener("change", (e) => {
      settings.sound = e.target.checked;
      saveSettings();
    });
    document.getElementById("select-round-size").addEventListener("change", (e) => {
      settings.roundSize = parseInt(e.target.value, 10);
      saveSettings();
    });
    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (confirm(t("confirmReset"))) {
        progress = {};
        saveProgress();
        alert(t("resetDone"));
      }
    });

    document.querySelectorAll(".lang-switch button, .lang-switch-inline button").forEach((b) => {
      b.addEventListener("click", () => setLang(b.getAttribute("data-lang")));
    });
  }

  function registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("service-worker.js").catch(() => {});
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyStaticI18N();
    loadQuestions();
    registerSW();
  });
})();
