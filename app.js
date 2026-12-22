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
      homeSubtitle: "اختبر معلوماتك في ١٢ تصنيفًا: السيرة والقرآن والحديث والفقه والعقيدة وغيرها",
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
      explainHeading: "💡 الشرح والدليل",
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
      modeSolo: "🧍 فردي",
      modeDuel: "⚔️ تحدي أونلاين",
      duelSearchTitle: "بندوّر على خصم...",
      duelSearchSub: "التصنيف: {cat} - المستوى: {lvl}",
      btnCancelSearch: "إلغاء البحث",
      duelUnavailable: "التحدي الأونلاين محتاج اتصال بالإنترنت. تأكد من الشبكة وجرّب تاني.",
      duelMeLabel: "إنت",
      duelOpponentLabel: "الخصم",
      duelWaitingOpponent: "في انتظار ما يخلّص الخصم...",
      duelWinBanner: "فزت! 🏆",
      duelLoseBanner: "خسرت المرة دي 😅",
      duelTieBanner: "تعادل! 🤝",
      duelOpponentGoneBanner: "الخصم مكملش الجولة",
      btnDuelRematch: "تحدي تاني",
      shareDuelLine1: "لعبت تحدي أونلاين في تحدي الإيمان! 🕌⚔️",
      shareDuelLine2: "إنت: {me}/{total} - الخصم: {opp}/{total}",
      shareDuelResult: "📤 شارك نتيجة التحدي",
      opponentProgressTemplate: "الخصم: {answered}/{total}",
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
      homeSubtitle: "Test your knowledge across 12 categories: Seerah, Quran, Hadith, Fiqh, Aqeedah, and more",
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
      explainHeading: "💡 Explanation & Reference",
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
      modeSolo: "🧍 Solo",
      modeDuel: "⚔️ Online Duel",
      duelSearchTitle: "Looking for an opponent...",
      duelSearchSub: "Category: {cat} - Level: {lvl}",
      btnCancelSearch: "Cancel Search",
      duelUnavailable: "Online duels need an internet connection. Check your network and try again.",
      duelMeLabel: "You",
      duelOpponentLabel: "Opponent",
      duelWaitingOpponent: "Waiting for your opponent to finish...",
      duelWinBanner: "You won! 🏆",
      duelLoseBanner: "You lost this round 😅",
      duelTieBanner: "It's a tie! 🤝",
      duelOpponentGoneBanner: "Your opponent didn't finish",
      btnDuelRematch: "Duel Again",
      shareDuelLine1: "I just played an online duel in Iman Challenge! 🕌⚔️",
      shareDuelLine2: "Me: {me}/{total} - Opponent: {opp}/{total}",
      shareDuelResult: "📤 Share duel result",
      opponentProgressTemplate: "Opponent: {answered}/{total}",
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
    seerah: {
      ar: { name: "السيرة النبوية", desc: "محطات من حياة النبي ﷺ منذ المولد حتى الهجرة والدعوة" },
      en: { name: "Prophetic Biography", desc: "Milestones from the life of the Prophet ﷺ, from birth through the Hijrah and the call to Islam" },
      emoji: "🕋",
      accent: "linear-gradient(135deg, #8a5a2e, #4a2e12)",
    },
    aqeedah: {
      ar: { name: "العقيدة", desc: "أركان الإيمان وأصول العقيدة الإسلامية" },
      en: { name: "Islamic Creed", desc: "The pillars of faith and the foundations of Islamic belief" },
      emoji: "☪️",
      accent: "linear-gradient(135deg, #6a3d9a, #3d1f5c)",
    },
    hadith: {
      ar: { name: "الحديث الشريف", desc: "أحاديث النبي ﷺ وعلوم مصطلح الحديث" },
      en: { name: "Hadith", desc: "The sayings of the Prophet ﷺ and the sciences of hadith terminology" },
      emoji: "📜",
      accent: "linear-gradient(135deg, #2e8a6f, #164a3b)",
    },
    akhlaq: {
      ar: { name: "الأخلاق والآداب", desc: "مكارم الأخلاق وآداب التعامل في الإسلام" },
      en: { name: "Ethics & Manners", desc: "Noble character and etiquette in Islamic teachings" },
      emoji: "🌸",
      accent: "linear-gradient(135deg, #d46a8a, #8a2e4a)",
    },
    history: {
      ar: { name: "التاريخ الإسلامي", desc: "أحداث ورجال صنعوا تاريخ الأمة الإسلامية" },
      en: { name: "Islamic History", desc: "Events and figures that shaped the history of the Muslim ummah" },
      emoji: "🏛️",
      accent: "linear-gradient(135deg, #8a7a2e, #4a3f12)",
    },
    muamalat: {
      ar: { name: "فقه المعاملات", desc: "أحكام البيوع والعقود والمعاملات المالية" },
      en: { name: "Fiqh of Transactions", desc: "Rulings on sales, contracts, and financial dealings" },
      emoji: "🤝",
      accent: "linear-gradient(135deg, #2e6a8a, #123c4a)",
    },
    aalam: {
      ar: { name: "أعلام المسلمين", desc: "علماء وقادة ورموز تركوا بصمتهم في تاريخ الإسلام" },
      en: { name: "Notable Muslims", desc: "Scholars, leaders, and figures who left their mark on Islamic history" },
      emoji: "⭐",
      accent: "linear-gradient(135deg, #a98a3e, #5c4a1f)",
    },
    usra: {
      ar: { name: "فقه الأسرة", desc: "أحكام الزواج والطلاق وحقوق الأسرة في الإسلام" },
      en: { name: "Family Fiqh", desc: "Rulings on marriage, divorce, and family rights in Islam" },
      emoji: "👨‍👩‍👧‍👦",
      accent: "linear-gradient(135deg, #3e8a5a, #1f5c35)",
    },
    adab: {
      ar: { name: "الآداب الإسلامية", desc: "آداب السلام والطعام والزيارة وحسن المعاملة" },
      en: { name: "Islamic Etiquette", desc: "The manners of greeting, eating, visiting, and good conduct" },
      emoji: "🤲",
      accent: "linear-gradient(135deg, #8a3e6a, #4a1f3c)",
    },
  };
  // خريطة الاسم العربي للتصنيف (كما في ملفات CSV الأصلية) إلى المعرّف الداخلي
  const CATEGORY_AR_TO_ID = {
    "قصص الأنبياء": "prophets",
    "فقه العبادات": "fiqh",
    "القرآن الكريم": "quran",
    "السيرة النبوية": "seerah",
    "العقيدة": "aqeedah",
    "الحديث الشريف": "hadith",
    "الأخلاق والآداب": "akhlaq",
    "التاريخ الإسلامي": "history",
    "فقه المعاملات": "muamalat",
    "أعلام المسلمين": "aalam",
    "فقه الأسرة": "usra",
    "الآداب الإسلامية": "adab",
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
  let QUESTIONS_BY_ID = {};
  let lang = "ar";
  let playMode = "solo"; // "solo" | "duel"
  let state = {
    mode: "solo",
    category: null, // id: prophets/fiqh/quran
    level: null,     // id: basic/intermediate/advanced/hard
    roundQuestions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    wrongReview: [],
  };

  // ---------- التحدي الأونلاين: هوية عشوائية بدون تسجيل دخول ----------
  const DUEL_PLAYER_KEY = "deen_quiz_player_id_v1";
  const DUEL_NICK_KEY = "deen_quiz_nickname_v1";
  const NICK_POOL = [
    "الفارس الذهبي", "نجم السحر", "الصقر الأخضر", "حارس الأسرار", "النسر الشامخ",
    "القمر المنير", "السيف البتار", "الأمير الصامد", "الفهد السريع", "النور الساطع",
    "الأسد الهصور", "البرق الخاطف", "الفجر الصادق", "الريح العاتية", "الجوهرة النادرة",
    "الشهاب الثاقب",
  ];

  function uuidFallback() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
  function getPlayerId() {
    let id = localStorage.getItem(DUEL_PLAYER_KEY);
    if (!id) {
      id = window.crypto && crypto.randomUUID ? crypto.randomUUID() : uuidFallback();
      try { localStorage.setItem(DUEL_PLAYER_KEY, id); } catch (e) {}
    }
    return id;
  }
  function getNickname() {
    let nick = localStorage.getItem(DUEL_NICK_KEY);
    if (!nick) {
      const base = NICK_POOL[Math.floor(Math.random() * NICK_POOL.length)];
      nick = base + " " + Math.floor(100 + Math.random() * 900);
      try { localStorage.setItem(DUEL_NICK_KEY, nick); } catch (e) {}
    }
    return nick;
  }

  // ---------- حالة التحدي الحالي ----------
  let duel = {
    duelId: null,
    playerId: null,
    isPlayer1: false,
    opponentNickname: "",
    questionIds: [],
    unsubRow: null,
    unsubAnswers: null,
    oppAnswered: 0,
    oppCorrect: 0,
    finishTimeoutId: null,
  };

  function cleanupDuelSubscriptions() {
    if (duel.unsubRow) { duel.unsubRow(); duel.unsubRow = null; }
    if (duel.unsubAnswers) { duel.unsubAnswers(); duel.unsubAnswers = null; }
    if (duel.finishTimeoutId) { clearTimeout(duel.finishTimeoutId); duel.finishTimeoutId = null; }
  }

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
  function launchConfetti(boxId) {
    const box = document.getElementById(boxId || "confetti");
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
      .then((data) => {
        ALL_QUESTIONS = data;
        QUESTIONS_BY_ID = {};
        data.forEach((q) => { if (q.id) QUESTIONS_BY_ID[q.id] = q; });
      })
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
    setText("mode-solo", t("modeSolo"));
    setText("mode-duel", t("modeDuel"));
    setText("duel-search-title", t("duelSearchTitle"));
    setText("btn-cancel-search", t("btnCancelSearch"));
    setText("btn-share-duel-result", t("shareDuelResult"));
    setText("btn-duel-rematch", t("btnDuelRematch"));
    setText("btn-duel-to-home", t("btnToHome"));
    setText("duel-me-name", t("duelMeLabel"));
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
      div.addEventListener("click", () => {
        if (playMode === "duel") startDuelSearch(catId, lvlId);
        else startQuiz(catId, lvlId);
      });
      list.appendChild(div);
    });
  }

  function setPlayMode(mode) {
    playMode = mode;
    document.getElementById("mode-solo").classList.toggle("active", mode === "solo");
    document.getElementById("mode-duel").classList.toggle("active", mode === "duel");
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

    state.mode = "solo";
    state.category = catId;
    state.level = lvlId;
    state.roundQuestions = picked.map((q) => {
      const optionsWithFlag = q.options.map((opt, i) => ({ opt, correct: i === q.ans }));
      return { q, options: shuffle(optionsWithFlag) };
    });
    state.currentIndex = 0;
    state.score = 0;
    state.wrongReview = [];

    document.getElementById("opponent-strip").style.display = "none";
    showScreen("screen-quiz");
    renderQuestion();
  }

  // ---------- التحدي الأونلاين: البحث عن خصم ----------
  function startDuelSearch(catId, lvlId) {
    if (!window.Duel || !window.Duel.isAvailable()) {
      alert(t("duelUnavailable"));
      return;
    }
    const pool = questionsFor(catId, lvlId);
    if (pool.length < 2) {
      alert(t("noQuestions"));
      return;
    }
    const roundSize = Math.min(settings.roundSize, pool.length);
    const picked = shuffle(pool).slice(0, roundSize);
    const questionIds = picked.map((q) => q.id);

    const catMeta = CATEGORY_META[catId];
    const lvlMeta = LEVEL_META[lvlId];
    document.getElementById("duel-search-sub").textContent = fillTemplate(t("duelSearchSub"), {
      cat: catMeta ? catMeta[lang].name : catId,
      lvl: lvlMeta ? lvlMeta[lang] : lvlId,
    });
    showScreen("screen-duel-search");

    const playerId = getPlayerId();
    const nickname = getNickname();

    window.Duel.findOrCreateDuel(playerId, nickname, catId, lvlId, questionIds)
      .then((row) => handleDuelRow(row, playerId))
      .catch((err) => {
        console.error("duel match error", err);
        alert(t("duelUnavailable"));
        showScreen("screen-levels");
      });
  }

  function handleDuelRow(row, playerId) {
    if (!row) return;
    if (row.status === "cancelled") {
      showScreen("screen-levels");
      return;
    }
    if (row.status === "matched" || row.status === "finished") {
      beginDuelPlay(row, playerId);
      return;
    }
    // لسه status === "waiting": استنى الخصم عبر Realtime + متابعة احتياطية
    duel.duelId = row.id;
    duel.playerId = playerId;
    duel.unsubRow = window.Duel.subscribeDuelRow(row.id, (updated) => {
      if (updated.status === "matched") beginDuelPlay(updated, playerId);
    });
    // متابعة احتياطية لو الـ Realtime اتأخر
    const poll = setInterval(() => {
      if (document.getElementById("screen-duel-search").classList.contains("active")) {
        window.Duel.fetchDuel(row.id).then((r) => {
          if (r.status === "matched") { clearInterval(poll); beginDuelPlay(r, playerId); }
          else if (r.status === "cancelled") { clearInterval(poll); showScreen("screen-levels"); }
        }).catch(() => {});
      } else {
        clearInterval(poll);
      }
    }, 3000);
  }

  function beginDuelPlay(row, playerId) {
    cleanupDuelSubscriptions();
    const isPlayer1 = row.player1_id === playerId;
    duel.duelId = row.id;
    duel.playerId = playerId;
    duel.isPlayer1 = isPlayer1;
    duel.opponentNickname = isPlayer1 ? (row.player2_nickname || t("duelOpponentLabel")) : row.player1_nickname;
    duel.questionIds = row.question_ids || [];
    duel.oppAnswered = 0;
    duel.oppCorrect = 0;

    const picked = duel.questionIds.map((id) => QUESTIONS_BY_ID[id]).filter(Boolean);
    if (picked.length === 0) {
      alert(t("duelUnavailable"));
      showScreen("screen-levels");
      return;
    }

    state.mode = "duel";
    state.category = row.cat;
    state.level = row.lvl;
    state.roundQuestions = picked.map((q) => {
      const optionsWithFlag = q.options.map((opt, i) => ({ opt, correct: i === q.ans }));
      return { q, options: shuffle(optionsWithFlag) };
    });
    state.currentIndex = 0;
    state.score = 0;
    state.wrongReview = [];

    const strip = document.getElementById("opponent-strip");
    strip.style.display = "flex";
    document.getElementById("opponent-name").textContent = duel.opponentNickname;
    updateOpponentProgressText();

    duel.unsubAnswers = window.Duel.subscribeAnswers(duel.duelId, (row2) => {
      if (row2.player_id === duel.playerId) return;
      duel.oppAnswered++;
      if (row2.correct) duel.oppCorrect++;
      updateOpponentProgressText();
    });

    showScreen("screen-quiz");
    renderQuestion();
  }

  function updateOpponentProgressText() {
    const el = document.getElementById("opponent-progress");
    if (!el) return;
    el.textContent = fillTemplate(t("opponentProgressTemplate"), {
      answered: toLocaleDigits(duel.oppAnswered),
      total: toLocaleDigits(state.roundQuestions.length || 0),
    });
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
    const explainBox = document.getElementById("explain-box");
    if (explainBox) explainBox.style.display = "none";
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

    const explainBox = document.getElementById("explain-box");
    const shrh = item.q.shrh && item.q.shrh[lang];
    const dalil = item.q.dalil && item.q.dalil[lang];
    if (explainBox && (shrh || dalil)) {
      document.getElementById("explain-heading").textContent = t("explainHeading");
      document.getElementById("explain-text").textContent = shrh || "";
      document.getElementById("explain-dalil").textContent = dalil ? `📖 ${dalil}` : "";
      explainBox.style.display = "block";
    } else if (explainBox) {
      explainBox.style.display = "none";
    }

    if (state.mode === "duel" && duel.duelId) {
      window.Duel.submitAnswer(duel.duelId, duel.playerId, state.currentIndex, !!o.correct).catch(() => {});
    }
  }

  function nextQuestion() {
    if (!state.answered) return;
    state.currentIndex++;
    if (state.currentIndex >= state.roundQuestions.length) {
      if (state.mode === "duel") finishDuelQuiz();
      else finishQuiz();
    } else {
      renderQuestion();
    }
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

  // ---------- إنهاء جولة التحدي الأونلاين ----------
  function finishDuelQuiz() {
    const total = state.roundQuestions.length;
    cleanupDuelSubscriptions();

    document.getElementById("duel-me-score").textContent = toLocaleDigits(state.score);
    document.getElementById("duel-opp-name").textContent = duel.opponentNickname || "—";
    document.getElementById("duel-opp-score").textContent = "…";
    document.getElementById("duel-result-banner").textContent = t("duelWaitingOpponent");
    document.getElementById("duel-waiting-note").textContent = "";
    const confettiBox = document.getElementById("duel-confetti");
    if (confettiBox) confettiBox.innerHTML = "";
    showScreen("screen-duel-result");

    window.Duel.finishDuel(duel.duelId, duel.playerId).catch(() => {});

    duel.unsubRow = window.Duel.subscribeDuelRow(duel.duelId, (row) => {
      if (row.status === "finished") renderDuelFinalResult(duel.duelId, total);
    });

    // متابعة احتياطية + مهلة لو الخصم اختفى
    let attempts = 0;
    const poll = setInterval(() => {
      attempts++;
      window.Duel.fetchDuel(duel.duelId).then((row) => {
        if (row.status === "finished") {
          clearInterval(poll);
          renderDuelFinalResult(duel.duelId, total);
        } else if (attempts >= 40) { // بعد حوالي دقيقتين من غير رد
          clearInterval(poll);
          renderDuelTimeout(total);
        }
      }).catch(() => {});
    }, 3000);
    duel.finishTimeoutId = poll;
  }

  function renderDuelTimeout(total) {
    cleanupDuelSubscriptions();
    document.getElementById("duel-result-banner").textContent = t("duelOpponentGoneBanner");
    document.getElementById("duel-opp-score").textContent = "—";
    document.getElementById("duel-waiting-note").textContent = "";
  }

  function renderDuelFinalResult(duelId, total) {
    cleanupDuelSubscriptions();
    window.Duel.getResult(duelId).then((r) => {
      if (!r) return;
      const myScore = duel.isPlayer1 ? Number(r.player1_score) : Number(r.player2_score);
      const oppScore = duel.isPlayer1 ? Number(r.player2_score) : Number(r.player1_score);
      const myFinishedAt = duel.isPlayer1 ? r.player1_finished_at : r.player2_finished_at;
      const oppFinishedAt = duel.isPlayer1 ? r.player2_finished_at : r.player1_finished_at;

      document.getElementById("duel-me-score").textContent = toLocaleDigits(myScore);
      document.getElementById("duel-opp-score").textContent = toLocaleDigits(oppScore);

      let banner;
      if (myScore > oppScore) banner = t("duelWinBanner");
      else if (myScore < oppScore) banner = t("duelLoseBanner");
      else {
        const myTime = myFinishedAt ? new Date(myFinishedAt).getTime() : Infinity;
        const oppTime = oppFinishedAt ? new Date(oppFinishedAt).getTime() : Infinity;
        if (myTime === oppTime) banner = t("duelTieBanner");
        else banner = myTime < oppTime ? t("duelWinBanner") : t("duelLoseBanner");
      }
      document.getElementById("duel-result-banner").textContent = banner;
      document.getElementById("duel-waiting-note").textContent = "";

      if (banner === t("duelWinBanner")) launchConfetti("duel-confetti");

      duel._lastResult = { myScore, oppScore, total };
    }).catch(() => {});
  }

  function shareDuelResult() {
    const r = duel._lastResult;
    if (!r) return;
    const line1 = t("shareDuelLine1");
    const line2 = fillTemplate(t("shareDuelLine2"), {
      me: toLocaleDigits(r.myScore),
      opp: toLocaleDigits(r.oppScore),
      total: toLocaleDigits(r.total),
    });
    const text = `${line1}\n${line2}\n\n${t("shareChallenge")}\n${APP_URL}`;
    shareOnWhatsApp(text);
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
      if (confirm(t("btnQuitConfirm"))) {
        if (state.mode === "duel") cleanupDuelSubscriptions();
        showScreen("screen-home");
      }
    });

    document.getElementById("mode-solo").addEventListener("click", () => setPlayMode("solo"));
    document.getElementById("mode-duel").addEventListener("click", () => setPlayMode("duel"));

    document.getElementById("btn-cancel-search").addEventListener("click", () => {
      cleanupDuelSubscriptions();
      if (duel.duelId && duel.playerId) window.Duel.cancelDuel(duel.duelId, duel.playerId);
      showScreen("screen-levels");
    });

    document.getElementById("btn-share-duel-result").addEventListener("click", shareDuelResult);
    document.getElementById("btn-duel-rematch").addEventListener("click", () => {
      if (state.category && state.level) startDuelSearch(state.category, state.level);
    });
    document.getElementById("btn-duel-to-home").addEventListener("click", () => {
      cleanupDuelSubscriptions();
      showScreen("screen-home");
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
