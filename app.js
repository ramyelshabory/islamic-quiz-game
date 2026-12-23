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
      homeFooter: "نسخة {v}",
      homeFooterVersion: "١٫٠",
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
      settingsNote: "تحدي الإيمان © {year}",
      confirmReset: "سيتم حذف كل تقدمك وإحصائياتك المحفوظة. متابعة؟",
      resetDone: "تم إعادة التعيين.",
      noQuestions: "لا توجد أسئلة بعد في هذا المستوى.",
      loadError: "تعذر تحميل الأسئلة. تأكد من الاتصال وأعد المحاولة.",
      letters: ["أ", "ب", "ج", "د"],
      labelRateApp: "قيّم التطبيق",
      labelInviteFriend: "ادعُ صديق",
      labelAboutLink: "عن التطبيق والمصادر",
      labelPrivacyLink: "سياسة الخصوصية",
      labelAchievementsLink: "الإنجازات",
      achievementsTitle: "الإنجازات",
      aboutTitle: "عن التطبيق والمصادر",
      inviteShareText: "جرّب معايا تطبيق تحدي الإيمان 🕌 - اختبر معلوماتك الدينية في ١٢ تصنيفًا وتحدَّ أصدقاءك أونلاين!",
      streakTextDays: "{n} يوم متتالي 🔥",
      streakTextNone: "ابدأ سلسلة أيامك المتتالية اليوم! 🔥",
      streakBest: "أطول سلسلة: {n} يوم",
      newAchievementToast: "🏆 إنجاز جديد: {name}",
      aboutIntro: {
        title: "عن تطبيق تحدي الإيمان",
        body: "تحدي الإيمان هو تطبيق تريفيا (أسئلة وأجوبة) تعليمي وترفيهي يهدف لمراجعة وتثبيت المعلومات الدينية العامة بطريقة ممتعة. الأسئلة مُعدّة لتكون متوافقة مع المعلوم من الدين بالضرورة والمصادر المعتمدة والمشهورة، وتغطي معلومات عامة ومتعارف عليها وليست اجتهادات أو آراء فقهية خلافية.",
      },
      aboutSourcesTitle: "منهجية إعداد الأسئلة",
      aboutSourcesBody: "تم إعداد بنك الأسئلة بالاعتماد على مصادر عامة معتمدة ومشهورة، منها: القرآن الكريم وتفاسيره المعتمدة، كتب السيرة النبوية المعروفة، كتب الحديث الصحيحة (كالبخاري ومسلم)، وكتب التاريخ الإسلامي والفقه المقارن المعروفة. تم إجراء مراجعة آلية لجودة واتساق الأسئلة (تكرار، تناقضات، توازن صياغة الإجابات).",
      aboutDisclaimerTitle: "تنويه مهم",
      aboutDisclaimerBody: "هذا التطبيق أداة تعليمية وترفيهية لمراجعة المعلومات العامة، وليس مرجعًا للفتوى أو الأحكام الشرعية التفصيلية. للمسائل الفقهية أو العقدية الدقيقة، يُرجى الرجوع لأهل العلم والمصادر الموثوقة المعتمدة. إذا لاحظت أي خطأ أو عدم دقة في أحد الأسئلة، نرحب بالتواصل للتصحيح.",
      aboutCreditsTitle: "عن النسخة",
      aboutCreditsBody: "تحدي الإيمان © {year} - جميع الحقوق محفوظة.",
    },
    en: {
      dir: "ltr",
      htmlLang: "en",
      homeTitle: "Iman Challenge",
      homeSubtitle: "Test your knowledge across 12 categories: Seerah, Quran, Hadith, Fiqh, Aqeedah, and more",
      btnStart: "Start Challenge",
      btnStats: "My Stats",
      btnSettings: "Settings",
      homeFooter: "Version {v}",
      homeFooterVersion: "1.0",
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
      settingsNote: "Iman Challenge © {year}",
      confirmReset: "This will delete all your saved progress and stats. Continue?",
      resetDone: "Progress has been reset.",
      noQuestions: "No questions available yet for this level.",
      loadError: "Could not load the questions. Check your connection and try again.",
      letters: ["A", "B", "C", "D"],
      labelRateApp: "Rate the App",
      labelInviteFriend: "Invite a Friend",
      labelAboutLink: "About & Sources",
      labelPrivacyLink: "Privacy Policy",
      labelAchievementsLink: "Achievements",
      achievementsTitle: "Achievements",
      aboutTitle: "About & Sources",
      inviteShareText: "Try Iman Challenge with me 🕌 - test your Islamic knowledge across 12 categories and challenge your friends online!",
      streakTextDays: "{n}-day streak 🔥",
      streakTextNone: "Start your daily streak today! 🔥",
      streakBest: "Best streak: {n} days",
      newAchievementToast: "🏆 New achievement: {name}",
      aboutIntro: {
        title: "About Iman Challenge",
        body: "Iman Challenge is an educational trivia app designed to review and reinforce general Islamic knowledge in an engaging way. The questions are prepared to align with well-established, widely-agreed-upon religious knowledge and well-known sources, covering general and uncontested information rather than disputed scholarly opinions.",
      },
      aboutSourcesTitle: "Question Methodology",
      aboutSourcesBody: "The question bank was prepared based on well-known, widely accepted general sources, including: the Holy Quran and its established interpretations (tafsir), well-known books of the Prophet's biography (seerah), authentic hadith collections (such as Bukhari and Muslim), and well-known books of Islamic history and comparative fiqh. The questions underwent an automated quality and consistency review (checking for duplicates, contradictions, and balanced answer phrasing).",
      aboutDisclaimerTitle: "Important Note",
      aboutDisclaimerBody: "This app is an educational and entertainment tool for reviewing general knowledge, and is not a reference for religious rulings (fatwas) or detailed jurisprudential matters. For precise fiqh or creed-related questions, please consult qualified scholars and trusted, established sources. If you notice an error or inaccuracy in any question, we welcome your feedback so it can be corrected.",
      aboutCreditsTitle: "About This Version",
      aboutCreditsBody: "Iman Challenge © {year} - All rights reserved.",
    },
  };

  // أيقونات خطية أصلية (SVG) بدل الإيموجي — لتظهر بشكل موحّد على كل الأجهزة
  const ICONS = {
    book: '<path d="M4 6c2-1.3 4.5-2 8-2s6 .7 8 2v12c-2-1.3-4.5-2-8-2s-6 .7-8 2V6z"/><path d="M12 4v14"/>',
    mihrab: '<path d="M6 20V11c0-3.3 2.7-6 6-6s6 2.7 6 6v9"/><path d="M4 20h16"/><circle cx="12" cy="9" r="1.3"/>',
    crescentStar: '<path d="M14.8 4.3a7.6 7.6 0 1 0 5 13.3A9 9 0 0 1 14.8 4.3z"/><path d="M18.6 3.4l.6 1.4 1.4.5-1.4.6-.6 1.4-.5-1.4-1.4-.6 1.4-.5z"/>',
    lantern: '<circle cx="12" cy="2.6" r="0.9"/><path d="M12 3.6v2"/><path d="M9 6.8h6l1.3 2.4H7.7z"/><rect x="7.8" y="9.4" width="8.4" height="8.4" rx="2.2"/><path d="M7.8 12.6h8.4M7.8 15.8h8.4M12 9.4v8.4"/><path d="M10 19.9h4"/>',
    sunburst: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2.4M12 17.6V20M4 12h2.4M17.6 12H20M6.3 6.3l1.7 1.7M16 16l1.7 1.7M17.7 6.3L16 8M8 16l-1.7 1.7"/>',
    scroll: '<path d="M6 4h9a3 3 0 0 1 3 3v12a2 2 0 0 1-2 2H9" /><path d="M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2" /><path d="M9 9h7M9 13h5"/>',
    heart: '<path d="M12 21s-6.2-4.4-6.2-9.2a4 4 0 0 1 6.2-3.3 4 4 0 0 1 6.2 3.3C18.2 16.6 12 21 12 21z"/>',
    columns: '<path d="M4 9l8-5 8 5"/><path d="M5 20h14"/><path d="M6 20V9M9.3 20V9M12 20V9M14.7 20V9M18 20V9"/>',
    scale: '<path d="M12 3v15"/><path d="M8 21h8"/><path d="M5 8h14"/><path d="M5 8l-2.5 5a2.5 2.5 0 0 0 5 0L5 8z"/><path d="M19 8l-2.5 5a2.5 2.5 0 0 0 5 0L19 8z"/>',
    medal: '<circle cx="12" cy="9" r="5"/><path d="M9 13.3L7 21l5-3 5 3-2-7.7"/>',
    family: '<circle cx="8" cy="8" r="2.3"/><path d="M4 20v-2.6a4 4 0 0 1 8 0V20"/><circle cx="17" cy="9" r="1.9"/><path d="M14 20v-2.2a3.2 3.2 0 0 1 6 0V20"/>',
    hands: '<path d="M3 13c2 3 4 4 9 4s7-1 9-4"/><path d="M6 13V9a2 2 0 0 1 4 0v2M14 11V9a2 2 0 0 1 4 0v4"/>',
  };
  function iconSvg(path) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  }

  const CATEGORY_META = {
    prophets: {
      ar: { name: "قصص الأنبياء", desc: "رحلة مع أنبياء الله ورسله وقصصهم في القرآن" },
      en: { name: "Stories of the Prophets", desc: "A journey through the Prophets of Allah and their stories in the Quran" },
      icon: iconSvg(ICONS.book),
      accent: "#17916e",
      accentSoft: "#5fd4ad",
    },
    fiqh: {
      ar: { name: "فقه العبادات", desc: "أحكام الصلاة والصيام والزكاة والحج والطهارة" },
      en: { name: "Fiqh of Worship", desc: "Rulings on prayer, fasting, zakat, hajj, and purification" },
      icon: iconSvg(ICONS.mihrab),
      accent: "#c89a43",
      accentSoft: "#f0d9a0",
    },
    quran: {
      ar: { name: "القرآن الكريم", desc: "أسماء السور، علوم القرآن، والقصص القرآني" },
      en: { name: "The Holy Quran", desc: "Surah names, Quranic sciences, and Quranic narratives" },
      icon: iconSvg(ICONS.crescentStar),
      accent: "#2b6cb0",
      accentSoft: "#7eb3e8",
    },
    seerah: {
      ar: { name: "السيرة النبوية", desc: "محطات من حياة النبي ﷺ منذ المولد حتى الهجرة والدعوة" },
      en: { name: "Prophetic Biography", desc: "Milestones from the life of the Prophet ﷺ, from birth through the Hijrah and the call to Islam" },
      icon: iconSvg(ICONS.lantern),
      accent: "#c07830",
      accentSoft: "#eeb27a",
    },
    aqeedah: {
      ar: { name: "العقيدة", desc: "أركان الإيمان وأصول العقيدة الإسلامية" },
      en: { name: "Islamic Creed", desc: "The pillars of faith and the foundations of Islamic belief" },
      icon: iconSvg(ICONS.sunburst),
      accent: "#7c5cc9",
      accentSoft: "#b9a3ea",
    },
    hadith: {
      ar: { name: "الحديث الشريف", desc: "أحاديث النبي ﷺ وعلوم مصطلح الحديث" },
      en: { name: "Hadith", desc: "The sayings of the Prophet ﷺ and the sciences of hadith terminology" },
      icon: iconSvg(ICONS.scroll),
      accent: "#1fa3a3",
      accentSoft: "#79d9d9",
    },
    akhlaq: {
      ar: { name: "الأخلاق والآداب", desc: "مكارم الأخلاق وآداب التعامل في الإسلام" },
      en: { name: "Ethics & Manners", desc: "Noble character and etiquette in Islamic teachings" },
      icon: iconSvg(ICONS.heart),
      accent: "#cc5f84",
      accentSoft: "#eda9c0",
    },
    history: {
      ar: { name: "التاريخ الإسلامي", desc: "أحداث ورجال صنعوا تاريخ الأمة الإسلامية" },
      en: { name: "Islamic History", desc: "Events and figures that shaped the history of the Muslim ummah" },
      icon: iconSvg(ICONS.columns),
      accent: "#8a7a3e",
      accentSoft: "#d2c084",
    },
    muamalat: {
      ar: { name: "فقه المعاملات", desc: "أحكام البيوع والعقود والمعاملات المالية" },
      en: { name: "Fiqh of Transactions", desc: "Rulings on sales, contracts, and financial dealings" },
      icon: iconSvg(ICONS.scale),
      accent: "#3f7693",
      accentSoft: "#8cc0db",
    },
    aalam: {
      ar: { name: "أعلام المسلمين", desc: "علماء وقادة ورموز تركوا بصمتهم في تاريخ الإسلام" },
      en: { name: "Notable Muslims", desc: "Scholars, leaders, and figures who left their mark on Islamic history" },
      icon: iconSvg(ICONS.medal),
      accent: "#c9612e",
      accentSoft: "#ef9f73",
    },
    usra: {
      ar: { name: "فقه الأسرة", desc: "أحكام الزواج والطلاق وحقوق الأسرة في الإسلام" },
      en: { name: "Family Fiqh", desc: "Rulings on marriage, divorce, and family rights in Islam" },
      icon: iconSvg(ICONS.family),
      accent: "#5b6fc9",
      accentSoft: "#a4b0ea",
    },
    adab: {
      ar: { name: "الآداب الإسلامية", desc: "آداب السلام والطعام والزيارة وحسن المعاملة" },
      en: { name: "Islamic Etiquette", desc: "The manners of greeting, eating, visiting, and good conduct" },
      icon: iconSvg(ICONS.hands),
      accent: "#5f9e72",
      accentSoft: "#a3d6b2",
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

  const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.ramyelshabory.islamicquiz";

  // ---------- الإنجازات ----------
  const ACHIEVEMENTS = [
    {
      id: "first_step",
      icon: "🌱",
      name: { ar: "الخطوة الأولى", en: "First Step" },
      desc: { ar: "العب أول جولة", en: "Play your first round" },
      check: (p) => (p.__totalGames || 0) >= 1,
    },
    {
      id: "half_century",
      icon: "⭐",
      name: { ar: "٥٠ إجابة صحيحة", en: "50 Correct Answers" },
      desc: { ar: "اجمع ٥٠ إجابة صحيحة", en: "Collect 50 correct answers" },
      check: (p) => (p.__totalCorrect || 0) >= 50,
    },
    {
      id: "century",
      icon: "🏅",
      name: { ar: "١٠٠ إجابة صحيحة", en: "100 Correct Answers" },
      desc: { ar: "اجمع ١٠٠ إجابة صحيحة", en: "Collect 100 correct answers" },
      check: (p) => (p.__totalCorrect || 0) >= 100,
    },
    {
      id: "perfectionist",
      icon: "💯",
      name: { ar: "الإتقان", en: "Perfectionist" },
      desc: { ar: "حقق ١٠٠٪ في أي مستوى", en: "Score 100% in any level" },
      check: (p) => Object.keys(p).some((k) => !k.startsWith("__") && p[k].pct === 100),
    },
    {
      id: "category_explorer",
      icon: "🧭",
      name: { ar: "مستكشف", en: "Explorer" },
      desc: { ar: "العب في كل التصنيفات الـ١٢", en: "Play all 12 categories" },
      check: (p) => {
        const cats = new Set(Object.keys(p).filter((k) => !k.startsWith("__")).map((k) => k.split("||")[0]));
        return cats.size >= 12;
      },
    },
    {
      id: "hard_mode",
      icon: "🔥",
      name: { ar: "التحدي الصعب", en: "Hard Mode" },
      desc: { ar: "حقق نجمتين فأكثر بمستوى صعب", en: "Score 2+ stars on Hard level" },
      check: (p) => Object.keys(p).some((k) => !k.startsWith("__") && k.endsWith("||hard") && p[k].stars >= 2),
    },
    {
      id: "streak_3",
      icon: "📅",
      name: { ar: "٣ أيام متتالية", en: "3-Day Streak" },
      desc: { ar: "العب ٣ أيام متتالية", en: "Play 3 days in a row" },
      check: (p) => ((p.__streak && p.__streak.longest) || 0) >= 3,
    },
    {
      id: "streak_7",
      icon: "🔥",
      name: { ar: "أسبوع كامل", en: "Full Week" },
      desc: { ar: "العب ٧ أيام متتالية", en: "Play 7 days in a row" },
      check: (p) => ((p.__streak && p.__streak.longest) || 0) >= 7,
    },
    {
      id: "duel_winner",
      icon: "⚔️",
      name: { ar: "فارس التحدي", en: "Duel Champion" },
      desc: { ar: "اربح تحديًا أونلاين", en: "Win an online duel" },
      check: (p) => (p.__duelWins || 0) >= 1,
    },
  ];

  function todayLocalStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function updateStreak() {
    const today = todayLocalStr();
    const s = progress.__streak || { current: 0, longest: 0, lastDate: null };
    if (s.lastDate === today) {
      // already counted today
    } else {
      const yest = new Date();
      yest.setDate(yest.getDate() - 1);
      const yestStr = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, "0")}-${String(yest.getDate()).padStart(2, "0")}`;
      s.current = s.lastDate === yestStr ? s.current + 1 : 1;
      s.lastDate = today;
      if (s.current > s.longest) s.longest = s.current;
    }
    progress.__streak = s;
  }

  function checkAchievements() {
    const earned = progress.__achievements || [];
    const earnedSet = new Set(earned);
    const newly = [];
    ACHIEVEMENTS.forEach((a) => {
      if (!earnedSet.has(a.id) && a.check(progress)) {
        earned.push(a.id);
        newly.push(a);
      }
    });
    progress.__achievements = earned;
    return newly;
  }

  function renderAchievements() {
    const body = document.getElementById("achievements-body");
    const s = progress.__streak || { current: 0, longest: 0 };
    const streakLine = s.current > 0
      ? fillTemplate(t("streakTextDays"), { n: toLocaleDigits(s.current) })
      : t("streakTextNone");
    const bestLine = s.longest > 0 ? fillTemplate(t("streakBest"), { n: toLocaleDigits(s.longest) }) : "";
    let html = `<div class="streak-banner"><div>${streakLine}${bestLine ? "<br><span style=\"font-size:12px;font-weight:600;opacity:.75;\">" + bestLine + "</span>" : ""}</div></div>`;
    const earnedSet = new Set(progress.__achievements || []);
    html += '<div class="achv-grid">';
    ACHIEVEMENTS.forEach((a) => {
      const got = earnedSet.has(a.id);
      html += `
        <div class="achv-card ${got ? "" : "locked"}">
          <div class="achv-icon">${got ? a.icon : "🔒"}</div>
          <div class="achv-name">${a.name[lang]}</div>
          <div class="achv-desc">${a.desc[lang]}</div>
        </div>`;
    });
    html += "</div>";
    body.innerHTML = html;
  }

  function renderAbout() {
    const body = document.getElementById("about-body");
    const intro = t("aboutIntro");
    body.innerHTML = `
      <div class="about-section"><h3>${intro.title}</h3><p>${intro.body}</p></div>
      <div class="about-section"><h3>${t("aboutSourcesTitle")}</h3><p>${t("aboutSourcesBody")}</p></div>
      <div class="about-section"><h3>${t("aboutDisclaimerTitle")}</h3><p>${t("aboutDisclaimerBody")}</p></div>
      <div class="about-section"><h3>${t("aboutCreditsTitle")}</h3><p>${fillTemplate(t("aboutCreditsBody"), { year: toLocaleDigits(new Date().getFullYear()) })}</p></div>
    `;
  }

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
    document.getElementById("home-footer").innerHTML = fillTemplate(t("homeFooter"), {
      v: `<span class="num-ltr">${t("homeFooterVersion")}</span>`,
    });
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
    setText("settings-note", fillTemplate(t("settingsNote"), { year: toLocaleDigits(new Date().getFullYear()) }));
    setText("label-rate-app", t("labelRateApp"));
    setText("label-invite-friend", t("labelInviteFriend"));
    setText("label-about-link", t("labelAboutLink"));
    setText("label-privacy-link", t("labelPrivacyLink"));
    setText("label-achievements-link", t("labelAchievementsLink"));
    setText("about-title", t("aboutTitle"));
    setText("achievements-title", t("achievementsTitle"));
    updateRoundSizeOptions();

    document.querySelectorAll(".lang-switch button, .lang-switch-inline button").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    // إذا كانت شاشة التصنيفات/المستويات ظاهرة، أعد رسمها باللغة الجديدة
    if (document.getElementById("screen-categories").classList.contains("active")) renderCategories();
    if (document.getElementById("screen-levels").classList.contains("active") && state.category) renderLevels(state.category);
    if (document.getElementById("screen-stats").classList.contains("active")) renderStats();
    if (document.getElementById("screen-about").classList.contains("active")) renderAbout();
    if (document.getElementById("screen-achievements").classList.contains("active")) renderAchievements();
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
      div.style.setProperty("--cat-accent", meta.accent);
      div.style.setProperty("--cat-accent-soft", meta.accentSoft);
      div.innerHTML = `
        <div class="cat-icon">${meta.icon}</div>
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
    updateStreak();
    const newlyUnlocked = checkAchievements();
    saveProgress();

    const toastBox = document.getElementById("new-achievements-toast");
    if (toastBox) {
      toastBox.innerHTML = newlyUnlocked
        .map((a) => `<div class="achv-toast-item">${fillTemplate(t("newAchievementToast"), { name: a.name[lang] })} ${a.icon}</div>`)
        .join("");
    }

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

      if (banner === t("duelWinBanner")) {
        launchConfetti("duel-confetti");
        progress.__duelWins = (progress.__duelWins || 0) + 1;
        checkAchievements();
        saveProgress();
      }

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
      body.innerHTML = `<div class="stats-empty"><div class="stats-empty-icon">${iconSvg(ICONS.medal)}</div><div>${t("statsEmpty")}</div></div>`;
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

    document.getElementById("btn-rate-app").addEventListener("click", () => {
      window.open(PLAY_STORE_URL, "_blank", "noopener");
    });
    document.getElementById("btn-invite-friend").addEventListener("click", () => {
      shareOnWhatsApp(`${t("inviteShareText")}\n\n${APP_URL}`);
    });
    document.getElementById("btn-go-about").addEventListener("click", () => {
      renderAbout();
      showScreen("screen-about");
    });
    document.getElementById("btn-go-achievements").addEventListener("click", () => {
      renderAchievements();
      showScreen("screen-achievements");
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
