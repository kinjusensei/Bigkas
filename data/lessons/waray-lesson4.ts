import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 4 — imported from "Lesson Plan.pdf", pages 700–714.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pronunciation, pattern, fill-in, arrange, fourth option, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, completion requirement.
// Easy mode: the activities (matching, multiple choice, fill in the blanks,
// arrange the words, speaking, assessment) are from the Waray speaker
// questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf), copied
// exactly; each is marked "// From speaker questionnaire, item #N". The
// inferred drafts they replaced are in docs/easy-mode-removed/waray-lesson4.md.

export const warayLesson4: StructuredLesson = {
  lessonId: "waray_4",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 4,
  title: "Days, Months, and Time",
  level: "Beginner",
  unit: "Unit 1 – Fundamentals",
  estimatedDuration: "30–40 minutes",
  prerequisite: "Lessons 1–3 – Basic Greetings and Self-Introduction, Common Expressions and Responses, and Numbers and Counting",
  intro: [
    "People talk about days, dates, and time when making plans, attending school, going to work, or arranging meetings. Learning these expressions will help you understand schedules and communicate when an event will happen.",
    "In this lesson, you will learn how to say the days of the week, months of the year, and common time expressions in Waray.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify and understand the Waray names of the days of the week.",
    "Recognize and use the Waray names of the months.",
    "Understand basic expressions related to today, tomorrow, and yesterday.",
    "Ask and answer simple questions about dates and time.",
    "Use basic time expressions in everyday conversations.",
  ],
  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire, item #9.
      {
        id: 1,
        prompt: "What is the Waray word for December?",
        options: [
          { key: "A", text: "Hunyo" },
          { key: "B", text: "Oktubre" },
          { key: "C", text: "Disyembre" },
          { key: "D", text: "Setyembre" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire, item #10.
      {
        id: 2,
        prompt: "What does \"Alas-tres na\" mean?",
        options: [
          { key: "A", text: "It is three o'clock." },
          { key: "B", text: "It is five o'clock." },
          { key: "C", text: "It is twelve o'clock." },
          { key: "D", text: "It is seven o'clock." },
        ],
        answerKey: "A",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate the Expressions",
      kind: "translate",
      instructions: "Translate the following expressions into Waray.",
      items: [
        "What day is it today?",
        "What month is it now?",
        "See you tomorrow.",
        "It is three o'clock.",
        "I will go tomorrow.",
      ],
    },
    {
      title: "Arrange Your Schedule",
      kind: "arrange",
      instructions: "Imagine that you are planning a meeting with a friend. Complete the following information using Waray expressions.",
      items: [
        "Day of the meeting: __________",
        "Month: __________",
        "Time: __________",
        "Your response to your friend: __________",
      ],
    },
  ],
  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (docs/waray/Waray Questionnaire.pdf), item #1: the pairs
  // follow its answer key's letters; its unused Column B options are the
  // distractors. The items replaced are in docs/easy-mode-removed/waray-lesson4.md.
  matchActivity: {
    title: "Match the Days",
    instructions: "Match each English day with its correct Waray equivalent.",
    pairs: [
      { id: "1", term: "Monday", answer: "Lunes" },
      { id: "2", term: "Wednesday", answer: "Miyerkoles" },
      { id: "3", term: "Friday", answer: "Biyernes" },
      { id: "4", term: "Sunday", answer: "Domingo" },
      { id: "5", term: "Saturday", answer: "Sabado" },
    ],
    distractors: ["Martes","Huybes"],
  },
  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire, item #2.
      {
        id: 1,
        prompt: "What is the Waray word for February?",
        options: [
          { key: "A", text: "Pebrero" },
          { key: "B", text: "Agosto" },
          { key: "C", text: "Abril" },
          { key: "D", text: "Disyembre" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire, item #3.
      {
        id: 2,
        prompt: "What does \"Buwas\" mean?",
        options: [
          { key: "A", text: "Yesterday" },
          { key: "B", text: "Tomorrow" },
          { key: "C", text: "Today" },
          { key: "D", text: "Next week" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #4.
      {
        id: 3,
        prompt: "What does \"Ano na an oras?\" mean?",
        options: [
          { key: "A", text: "What day is it today?" },
          { key: "B", text: "What month is it now?" },
          { key: "C", text: "What time is it?" },
          { key: "D", text: "What year is it?" },
        ],
        answerKey: "C",
      },
    ],
  },
  // Same XP as Kapampangan Easy (60).
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary learning", xp: 10 },
      { section: "conversation", label: "Finish guided conversation", xp: 10 },
      { section: "match", label: "Complete matching activity", xp: 5 },
      { section: "sentences", label: "Complete sentence exercises", xp: 10 },
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      { section: "assessment", label: "Pass lesson assessment", xp: 15 },
    ],
    total: 60,
    badge: {"name":"Calendar Explorer Badge","description":"Awarded to learners who successfully complete the lesson and demonstrate knowledge of days, months, and basic time expressions."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Recognize the seven days of the week in Waray.",
    "Identify the twelve months of the year.",
    "Understand basic expressions for today, tomorrow, and yesterday.",
    "Ask and answer simple questions about dates and time.",
    "Recognize common whole-hour expressions.",
  ],
  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own choices from the questionnaire.
  // Item #5 ("__________ yana. (Today)", answer "Yana") is HELD: the finished
  // sentence reads "Yana yana". See docs/waray/speaker-checklist.md.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete the sentence using the correct word from the choices.",
    items: [
      // From speaker questionnaire, item #6.
      {
        id: "1",
        sentence: "Enero an siyahan nga __________ han tuig.",
        answer: "bulan",
        wordBank: ["adlaw","oras","bulan","semana","minuto","gab-i"],
      },
    ],
  },
  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Waray: …").
  // Tiles are lower-case except names and days; the questionnaire's extra
  // words are the distractor tiles.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form the correct Waray sentence.",
    items: [
      // From speaker questionnaire, item #7.
      {
        id: "1",
        words: ["makadto","ako","buwas"],
        answer: ["makadto","ako","buwas"],
        display: "Makadto ako buwas.",
        meaning: "I will go tomorrow.",
        distractors: ["kakulop","Domingo"],
      },
    ],
  },
  // Speaking (Easy mode: 1 phrase, the speaker questionnaire's item #8).
  // The phrases replaced are in docs/easy-mode-removed/waray-lesson4.md.
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_4",
    phrases: [
      // From speaker questionnaire, item #8.
      {
        id: "1",
        text: "Ano nga adlaw yana?",
        meaning: "What day is it today?",
        audioUrl: require("../../assets/audio/Lesson Waray/ano nga adlaw yana.aac"),
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Asking About the Day.",
    lead: "You can begin by saying:",
    line: "Ano nga adlaw yana?",
    translation: "What day is it today?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Domingo",
      meaning: "Sunday",
      pronunciation: "do-MING-go",
      usage: "From this lesson's word list: days of the week.",
      example: [
        {
          speaker: "",
          text: "Domingo an amon adlaw hin pagpahuway.",
          translation: "Sunday is our rest day.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/domingo.aac"),
    },
    {
      term: "Lunes",
      meaning: "Monday",
      pronunciation: "LOO-nes",
      usage: "From this lesson's word list: days of the week.",
      example: [
        {
          speaker: "A",
          text: "Ano nga adlaw yana?",
          translation: "What day is it today?",
        },
        {
          speaker: "B",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/lunes.aac"),
    },
    {
      term: "Martes",
      meaning: "Tuesday",
      pronunciation: "MAR-tes",
      usage: "From this lesson's word list: days of the week.",
      example: [
        {
          speaker: "",
          text: "Martes yana.",
          translation: "It is Tuesday today.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/martes.aac"),
    },
    {
      term: "Miyerkoles",
      meaning: "Wednesday",
      pronunciation: "mi-YER-ko-les",
      usage: "From this lesson's word list: days of the week.",
      audioUrl: require("../../assets/audio/Lesson Waray/miyerkoles.aac"),
    },
    {
      term: "Huwebes",
      meaning: "Thursday",
      pronunciation: "hwe-BES",
      usage: "From this lesson's word list: days of the week.",
      audioUrl: require("../../assets/audio/Lesson Waray/huybes.aac"),
    },
    {
      term: "Biyernes",
      meaning: "Friday",
      pronunciation: "bi-YER-nes",
      usage: "From this lesson's word list: days of the week.",
      example: [
        {
          speaker: "A",
          text: "Ano nga adlaw kita magkikita?",
          translation: "What day will we meet?",
        },
        {
          speaker: "B",
          text: "Ha Biyernes.",
          translation: "On Friday.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/biyernes.aac"),
    },
    {
      term: "Sabado",
      meaning: "Saturday",
      pronunciation: "sa-BA-do",
      usage: "From this lesson's word list: days of the week.",
      audioUrl: require("../../assets/audio/Lesson Waray/sabado.aac"),
    },
    {
      term: "Enero",
      meaning: "January",
      pronunciation: "e-NE-ro",
      usage: "From this lesson's word list: months of the year.",
      example: [
        {
          speaker: "",
          text: "Enero yana.",
          translation: "It is January.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/enero.aac"),
    },
    {
      term: "Pebrero",
      meaning: "February",
      pronunciation: "pe-BRE-ro",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/pebrero.aac"),
    },
    {
      term: "Marso",
      meaning: "March",
      pronunciation: "MAR-so",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/marso.aac"),
    },
    {
      term: "Abril",
      meaning: "April",
      pronunciation: "A-bril",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/abril.aac"),
    },
    {
      term: "Mayo",
      meaning: "May",
      pronunciation: "MA-yo",
      usage: "From this lesson's word list: months of the year.",
      example: [
        {
          speaker: "",
          text: "Mayo an akon paborito nga bulan.",
          translation: "May is my favorite month.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/mayo.aac"),
    },
    {
      term: "Hunyo",
      meaning: "June",
      pronunciation: "HUN-yo",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/hunyo.aac"),
    },
    {
      term: "Hulyo",
      meaning: "July",
      pronunciation: "HUL-yo",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/hulyo.aac"),
    },
    {
      term: "Agosto",
      meaning: "August",
      pronunciation: "a-GOS-to",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/agosto.aac"),
    },
    {
      term: "Setyembre",
      meaning: "September",
      pronunciation: "set-YEM-bre",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/setyembre.aac"),
    },
    {
      term: "Oktubre",
      meaning: "October",
      pronunciation: "ok-TU-bre",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/oktubri.aac"),
    },
    {
      term: "Nobyembre",
      meaning: "November",
      pronunciation: "no-BYEM-bre",
      usage: "From this lesson's word list: months of the year.",
      audioUrl: require("../../assets/audio/Lesson Waray/nobyembre.aac"),
    },
    {
      term: "Disyembre",
      meaning: "December",
      pronunciation: "dis-YEM-bre",
      usage: "From this lesson's word list: months of the year.",
      example: [
        {
          speaker: "",
          text: "Disyembre an kataposan nga bulan han tuig.",
          translation: "December is the last month of the year.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/disyembre.aac"),
    },
    {
      term: "Adlaw",
      meaning: "Day",
      pronunciation: "AD-law",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "A",
          text: "Ano nga adlaw yana?",
          translation: "What day is it today?",
        },
        {
          speaker: "B",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 adlaw.aac"),
    },
    {
      term: "Semana",
      meaning: "Week",
      pronunciation: "se-MA-na",
      usage: "A common calendar expression.",
    },
    {
      term: "Bulan",
      meaning: "Month",
      pronunciation: "BU-lan",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "",
          text: "Ano nga bulan yana?",
          translation: "What month is it? / What month is it now?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/bulan.aac"),
    },
    {
      term: "Tuig",
      meaning: "Year",
      pronunciation: "TOO-ig",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "",
          text: "Enero an siyahan nga bulan han tuig.",
          translation: "January is the first month of the year.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/tuig.aac"),
    },
    {
      term: "Yana",
      meaning: "Today",
      pronunciation: "YA-na",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "A",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
        {
          speaker: "B",
          text: "May klase ba kita yana?",
          translation: "Do we have class today?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Buwas",
      meaning: "Tomorrow",
      pronunciation: "BU-was",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "A",
          text: "Makadto ka ba ha eskwelahan buwas?",
          translation: "Will you go to school tomorrow?",
        },
        {
          speaker: "B",
          text: "Oo, makadto ako.",
          translation: "Yes, I will go.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Buwas.aac"),
    },
    {
      term: "Kahapon",
      meaning: "Yesterday",
      pronunciation: "ka-HA-pon",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "",
          text: "Kinadto ako kahapon.",
          translation: "I went yesterday.",
        },
      ],
    },
    {
      term: "Yana nga aga",
      meaning: "This morning",
      pronunciation: "YA-na nga A-ga",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/yana nga aga.aac"),
    },
    {
      term: "Yana nga kulop",
      meaning: "This afternoon",
      pronunciation: "YA-na nga KU-lop",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/yana nga kulop.aac"),
    },
    {
      term: "Yana nga gab-i",
      meaning: "Tonight",
      pronunciation: "YA-na nga GAB-i",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/yana nga gab-i.aac"),
    },
    {
      term: "Sunod nga semana",
      meaning: "Next week",
      pronunciation: "SO-nod nga se-MA-na",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/sunod nga semana.aac"),
    },
    {
      term: "Sunod nga bulan",
      meaning: "Next month",
      pronunciation: "SO-nod nga BU-lan",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/sunod nga bulan.aac"),
    },
    {
      term: "Kada adlaw",
      meaning: "Every day",
      pronunciation: "KA-da AD-law",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/kada adlaw.aac"),
    },
    {
      term: "Oras",
      meaning: "Time / Hour",
      pronunciation: "O-ras",
      usage: "From this lesson's word list: time vocabulary.",
      example: [
        {
          speaker: "A",
          text: "Ha Biyernes.",
          translation: "On Friday.",
        },
        {
          speaker: "B",
          text: "Pira na an oras?",
          translation: "What time is it?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/oras.aac"),
    },
    {
      term: "Minuto",
      meaning: "Minute",
      pronunciation: "mi-NU-to",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/minuto.aac"),
    },
    {
      term: "Aga",
      meaning: "Morning",
      pronunciation: "A-ga",
      usage: "From this lesson's word list: time vocabulary.",
      example: [
        {
          speaker: "A",
          text: "Ano nga oras ka makadto?",
          translation: "What time will you go?",
        },
        {
          speaker: "B",
          text: "Alas-siyete han aga.",
          translation: "At seven in the morning.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Aga.aac"),
    },
    {
      term: "Kulop",
      meaning: "Afternoon",
      pronunciation: "KU-lop",
      usage: "From this lesson's word list: time vocabulary.",
      example: [
        {
          speaker: "A",
          text: "Pira na an oras?",
          translation: "What time is it?",
        },
        {
          speaker: "B",
          text: "Alas-tres han kulop.",
          translation: "At three in the afternoon.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Kulop.aac"),
    },
    {
      term: "Gab-i",
      meaning: "Evening / Night",
      pronunciation: "GAB-i",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/waray/L04 Gab-i.aac"),
    },
    {
      term: "Sayo",
      meaning: "Early",
      pronunciation: "SA-yo",
      usage: "From this lesson's word list: time vocabulary.",
    },
    {
      term: "Urhi",
      meaning: "Late",
      pronunciation: "UR-hi",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/urhi.aac"),
    },
    {
      term: "Yana",
      meaning: "Now",
      pronunciation: "YA-na",
      usage: "From this lesson's word list: time vocabulary.",
      example: [
        {
          speaker: "A",
          text: "May klase ba kita yana?",
          translation: "Do we have class today?",
        },
        {
          speaker: "B",
          text: "Oo, may klase kita.",
          translation: "Yes, we have class.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Ha urhi",
      meaning: "Later",
      pronunciation: "ha UR-hi",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/waray/L11 Ha urhi.aac"),
    },
    {
      term: "Antes",
      meaning: "Before",
      pronunciation: "AN-tes",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/antes.aac"),
    },
    {
      term: "Katapos",
      meaning: "After",
      pronunciation: "ka-TA-pos",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/katapos.aac"),
    },
    {
      term: "Iskedyul",
      meaning: "Schedule",
      pronunciation: "is-ke-DYUL",
      usage: "From this lesson's word list: time vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/iskedyul.aac"),
    },
    {
      term: "Yana",
      meaning: "Today / Now",
      pronunciation: "ya-na",
      usage: "From the language note \"Talking About Today, Tomorrow, and Yesterday\".",
      example: [
        {
          speaker: "A",
          text: "Ano nga adlaw yana?",
          translation: "What day is it today?",
        },
        {
          speaker: "B",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Alas-una",
      meaning: "1:00",
      pronunciation: "a-las-u-na",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-dos",
      meaning: "2:00",
      pronunciation: "a-las-dos",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-tres",
      meaning: "3:00",
      pronunciation: "a-las-tres",
      usage: "From the language note \"Telling Time\".",
      example: [
        {
          speaker: "A",
          text: "Pira na an oras?",
          translation: "What time is it?",
        },
        {
          speaker: "B",
          text: "Alas-tres han kulop.",
          translation: "At three in the afternoon.",
        },
      ],
    },
    {
      term: "Alas-kuwatro",
      meaning: "4:00",
      pronunciation: "a-las-ku-wat-ro",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-singko",
      meaning: "5:00",
      pronunciation: "a-las-sing-ko",
      usage: "From the language note \"Telling Time\".",
      example: [
        {
          speaker: "",
          text: "Alas-singko na.",
          translation: "It is five o'clock.",
        },
      ],
    },
    {
      term: "Alas-sais",
      meaning: "6:00",
      pronunciation: "a-las-sa-is",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-siyete",
      meaning: "7:00",
      pronunciation: "a-las-si-ye-te",
      usage: "From the language note \"Telling Time\".",
      example: [
        {
          speaker: "A",
          text: "Ano nga oras ka makadto?",
          translation: "What time will you go?",
        },
        {
          speaker: "B",
          text: "Alas-siyete han aga.",
          translation: "At seven in the morning.",
        },
      ],
    },
    {
      term: "Alas-otso",
      meaning: "8:00",
      pronunciation: "a-las-ot-so",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-nuwebe",
      meaning: "9:00",
      pronunciation: "a-las-nu-we-be",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-diyes",
      meaning: "10:00",
      pronunciation: "a-las-di-yes",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-onse",
      meaning: "11:00",
      pronunciation: "a-las-on-se",
      usage: "From the language note \"Telling Time\".",
    },
    {
      term: "Alas-dose",
      meaning: "12:00",
      pronunciation: "a-las-do-se",
      usage: "From the language note \"Telling Time\".",
      example: [
        {
          speaker: "",
          text: "Alas-dose na.",
          translation: "It is twelve o'clock.",
        },
      ],
    },
  ],
  greetings: [
    {
      term: "Adlaw",
      meaning: "Day",
      pronunciation: "AD-law",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "A",
          text: "Ano nga adlaw yana?",
          translation: "What day is it today?",
        },
        {
          speaker: "B",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 adlaw.aac"),
    },
    {
      term: "Semana",
      meaning: "Week",
      pronunciation: "se-MA-na",
      usage: "A common calendar expression.",
    },
    {
      term: "Bulan",
      meaning: "Month",
      pronunciation: "BU-lan",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "",
          text: "Ano nga bulan yana?",
          translation: "What month is it? / What month is it now?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/bulan.aac"),
    },
    {
      term: "Tuig",
      meaning: "Year",
      pronunciation: "TOO-ig",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "",
          text: "Enero an siyahan nga bulan han tuig.",
          translation: "January is the first month of the year.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/tuig.aac"),
    },
    {
      term: "Yana",
      meaning: "Today",
      pronunciation: "YA-na",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "A",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
        {
          speaker: "B",
          text: "May klase ba kita yana?",
          translation: "Do we have class today?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Buwas",
      meaning: "Tomorrow",
      pronunciation: "BU-was",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "A",
          text: "Makadto ka ba ha eskwelahan buwas?",
          translation: "Will you go to school tomorrow?",
        },
        {
          speaker: "B",
          text: "Oo, makadto ako.",
          translation: "Yes, I will go.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Buwas.aac"),
    },
    {
      term: "Kahapon",
      meaning: "Yesterday",
      pronunciation: "ka-HA-pon",
      usage: "A common calendar expression.",
      example: [
        {
          speaker: "",
          text: "Kinadto ako kahapon.",
          translation: "I went yesterday.",
        },
      ],
    },
    {
      term: "Yana nga aga",
      meaning: "This morning",
      pronunciation: "YA-na nga A-ga",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/yana nga aga.aac"),
    },
    {
      term: "Yana nga kulop",
      meaning: "This afternoon",
      pronunciation: "YA-na nga KU-lop",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/yana nga kulop.aac"),
    },
    {
      term: "Yana nga gab-i",
      meaning: "Tonight",
      pronunciation: "YA-na nga GAB-i",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/yana nga gab-i.aac"),
    },
    {
      term: "Sunod nga semana",
      meaning: "Next week",
      pronunciation: "SO-nod nga se-MA-na",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/sunod nga semana.aac"),
    },
    {
      term: "Sunod nga bulan",
      meaning: "Next month",
      pronunciation: "SO-nod nga BU-lan",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/sunod nga bulan.aac"),
    },
    {
      term: "Kada adlaw",
      meaning: "Every day",
      pronunciation: "KA-da AD-law",
      usage: "A common calendar expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/kada adlaw.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Saying the Day",
      pattern: "Day + yana.",
      examples: [
        "Lunes yana.",
        "Martes yana.",
      ],
    },
    {
      label: "Pattern 2: Asking the Day or Month",
      pattern: "Ano nga + adlaw / bulan + yana?",
      examples: [
        "Ano nga adlaw yana?",
        "Ano nga bulan yana?",
      ],
    },
    {
      label: "Pattern 3: Saying the Time",
      pattern: "Time + na.",
      examples: [
        "Alas-uno na.",
        "Alas-tres na.",
        "Alas-singko na.",
      ],
    },
  ],
  sentences: [
    {
      text: "Ano nga adlaw yana?",
      meaning: "What day is it today?",
      pronunciation: "A-no nga AD-law YA-na?",
      audioUrl: require("../../assets/audio/Lesson Waray/ano nga adlaw yana.aac"),
    },
    {
      text: "Lunes yana.",
      meaning: "Today is Monday.",
      pronunciation: "LOO-nes YA-na.",
    },
    {
      text: "Ano nga bulan yana?",
      meaning: "What month is it? / What month is it now?",
      pronunciation: "A-no nga BU-lan YA-na?",
    },
    {
      text: "Enero yana.",
      meaning: "It is January.",
      pronunciation: "e-NE-ro YA-na.",
    },
    {
      text: "Pira na an oras?",
      meaning: "What time is it?",
      pronunciation: "PI-ra na an O-ras?",
    },
    {
      text: "Alas-tres na.",
      meaning: "It is three o'clock.",
      pronunciation: "A-las-TRES na.",
      audioUrl: require("../../assets/audio/Lesson Waray/alas-tres na.aac"),
    },
    {
      text: "Aga na.",
      meaning: "It is morning.",
      pronunciation: "A-ga na.",
    },
    {
      text: "Kitaay kita buwas.",
      meaning: "See you tomorrow.",
      pronunciation: "ki-TA-ay KI-ta BU-was",
      audioUrl: require("../../assets/audio/Lesson Waray/kitaay kita buwas.aac"),
    },
    {
      text: "Makadto ako buwas.",
      meaning: "I will go tomorrow.",
      pronunciation: "ma-KAD-to A-ko BU-was",
    },
    {
      text: "Kinadto ako kahapon.",
      meaning: "I went yesterday.",
      pronunciation: "ki-NAD-to A-ko ka-HA-pon",
    },
    {
      text: "Ano nga adlaw kita magkikita?",
      meaning: "What day will we meet?",
      pronunciation: "A-no nga AD-law KI-ta mag-ki-KI-ta?",
    },
    {
      text: "Bakante ako buwas.",
      meaning: "I am available tomorrow.",
      pronunciation: "ba-KAN-te A-ko BU-was",
    },
    {
      text: "Domingo an amon adlaw hin pagpahuway.",
      meaning: "Sunday is our rest day.",
    },
    {
      text: "May klase ako ha Lunes.",
      meaning: "I have class on Monday.",
    },
    {
      text: "Magkikita kita ha Biyernes.",
      meaning: "We will meet on Friday.",
    },
    {
      text: "Martes yana.",
      meaning: "It is Tuesday today.",
    },
    {
      text: "Enero an siyahan nga bulan han tuig.",
      meaning: "January is the first month of the year.",
    },
    {
      text: "Mayo an akon paborito nga bulan.",
      meaning: "May is my favorite month.",
    },
    {
      text: "Disyembre an kataposan nga bulan han tuig.",
      meaning: "December is the last month of the year.",
    },
    {
      text: "Aada ako yana ha balay.",
      meaning: "I am at home today.",
    },
    {
      text: "Makadto ako ha eskwelahan buwas.",
      meaning: "I will go to school tomorrow.",
    },
    {
      text: "May klase kami kahapon.",
      meaning: "We had class yesterday.",
    },
    {
      text: "Alas-uno na.",
      meaning: "It is one o'clock.",
    },
    {
      text: "Alas-singko na.",
      meaning: "It is five o'clock.",
    },
    {
      text: "Alas-dose na.",
      meaning: "It is twelve o'clock.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Asking About the Day",
      lines: [
        {
          speaker: "Ana",
          text: "Ano nga adlaw yana?",
          translation: "What day is it today?",
          audioUrl: require("../../assets/audio/Lesson Waray/ano nga adlaw yana.aac"),
        },
        {
          speaker: "Ben",
          text: "Lunes yana.",
          translation: "It is Monday today.",
        },
        {
          speaker: "Ana",
          text: "May klase ba kita yana?",
          translation: "Do we have class today?",
        },
        {
          speaker: "Ben",
          text: "Oo, may klase kita.",
          translation: "Yes, we have class.",
        },
      ],
      situation: "Ana and Ben: Asking About the Day.",
    },
    {
      title: "Conversation 2: Asking About a Schedule",
      lines: [
        {
          speaker: "Mia",
          text: "Ano nga adlaw kita magkikita?",
          translation: "What day will we meet?",
        },
        {
          speaker: "Carlo",
          text: "Ha Biyernes.",
          translation: "On Friday.",
        },
        {
          speaker: "Mia",
          text: "Pira na an oras?",
          translation: "What time is it?",
        },
        {
          speaker: "Carlo",
          text: "Alas-tres han kulop.",
          translation: "At three in the afternoon.",
        },
      ],
      situation: "Mia and Carlo: Asking About a Schedule.",
    },
    {
      title: "Conversation 3: Talking About Tomorrow",
      lines: [
        {
          speaker: "Liza",
          text: "Makadto ka ba ha eskwelahan buwas?",
          translation: "Will you go to school tomorrow?",
        },
        {
          speaker: "Mark",
          text: "Oo, makadto ako.",
          translation: "Yes, I will go.",
        },
        {
          speaker: "Liza",
          text: "Ano nga oras ka makadto?",
          translation: "What time will you go?",
        },
        {
          speaker: "Mark",
          text: "Alas-siyete han aga.",
          translation: "At seven in the morning.",
        },
      ],
      situation: "Liza and Mark: Talking About Tomorrow.",
    },
  ],
  languageNotes: [
    {
      title: "A. Talking About Days",
      body: [
        "The days of the week are useful when discussing school schedules, workdays, appointments, and special events.",
      ],
      examples: [
        {
          text: "Domingo an amon adlaw hin pagpahuway.",
          meaning: "Sunday is our rest day.",
        },
        {
          text: "May klase ako ha Lunes.",
          meaning: "I have class on Monday.",
        },
        {
          text: "Magkikita kita ha Biyernes.",
          meaning: "We will meet on Friday.",
        },
      ],
    },
    {
      title: "A. Talking About Days",
      body: [
        "To ask someone what day it is, use:",
      ],
      examples: [
        {
          text: "Ano nga adlaw yana?",
          meaning: "What day is it today?",
        },
      ],
    },
    {
      title: "A. Talking About Days",
      body: [
        "You can answer by naming the day:",
      ],
      examples: [
        {
          text: "Martes yana.",
          meaning: "It is Tuesday today.",
        },
      ],
    },
    {
      title: "B. Talking About Months",
      body: [
        "Months are used when discussing birthdays, holidays, school activities, and important events.",
      ],
      examples: [
        {
          text: "Enero an siyahan nga bulan han tuig.",
          meaning: "January is the first month of the year.",
        },
        {
          text: "Mayo an akon paborito nga bulan.",
          meaning: "May is my favorite month.",
        },
        {
          text: "Disyembre an kataposan nga bulan han tuig.",
          meaning: "December is the last month of the year.",
        },
      ],
    },
    {
      title: "B. Talking About Months",
      body: [
        "To ask about the current month:",
      ],
      examples: [
        {
          text: "Ano nga bulan yana?",
          meaning: "What month is it now?",
        },
      ],
    },
    {
      title: "C. Talking About Today, Tomorrow, and Yesterday",
      body: [
        "These expressions help learners describe when something happens.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Yana",
            right: "Today / Now",
          },
          {
            left: "Buwas",
            right: "Tomorrow",
          },
          {
            left: "Kahapon",
            right: "Yesterday",
          },
          {
            left: "Yana nga aga",
            right: "This morning",
          },
          {
            left: "Yana nga kulop",
            right: "This afternoon",
          },
          {
            left: "Yana nga gab-i",
            right: "Tonight",
          },
        ],
      },
      examples: [
        {
          text: "Aada ako yana ha balay.",
          meaning: "I am at home today.",
        },
        {
          text: "Makadto ako ha eskwelahan buwas.",
          meaning: "I will go to school tomorrow.",
        },
        {
          text: "May klase kami kahapon.",
          meaning: "We had class yesterday.",
        },
      ],
    },
    {
      title: "D. Telling Time",
      body: [
        "Waray speakers commonly use Spanish-derived time expressions in everyday conversation.",
        "The following are common examples:",
      ],
      table: {
        leftHeading: "English Time",
        rightHeading: "Waray Expression",
        rows: [
          {
            left: "1:00",
            right: "Alas-una",
          },
          {
            left: "2:00",
            right: "Alas-dos",
          },
          {
            left: "3:00",
            right: "Alas-tres",
          },
          {
            left: "4:00",
            right: "Alas-kuwatro",
          },
          {
            left: "5:00",
            right: "Alas-singko",
          },
          {
            left: "6:00",
            right: "Alas-sais",
          },
          {
            left: "7:00",
            right: "Alas-siyete",
          },
          {
            left: "8:00",
            right: "Alas-otso",
          },
          {
            left: "9:00",
            right: "Alas-nuwebe",
          },
          {
            left: "10:00",
            right: "Alas-diyes",
          },
          {
            left: "11:00",
            right: "Alas-onse",
          },
          {
            left: "12:00",
            right: "Alas-dose",
          },
        ],
      },
    },
    {
      title: "D. Telling Time",
      body: [
        "For this beginner lesson, focus first on recognizing whole-hour expressions.",
      ],
      examples: [
        {
          text: "Alas-uno na.",
          meaning: "It is one o'clock.",
        },
        {
          text: "Alas-singko na.",
          meaning: "It is five o'clock.",
        },
        {
          text: "Alas-dose na.",
          meaning: "It is twelve o'clock.",
        },
      ],
    },
    {
      title: "D. Telling Time",
      body: [
        "To ask what time it is:",
      ],
      examples: [
        {
          text: "Pira na an oras?",
          meaning: "What time is it?",
        },
      ],
    },
    {
      title: "D. Telling Time",
      body: [
        "To specify morning or evening, include the appropriate time-of-day expression when needed.",
      ],
    },
    {
      title: "A. Days of the Week",
      body: [
        "Remember: These day names are commonly used in everyday speech. Listen to local speakers to become familiar with their natural pronunciation.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pronunciation",
    "pattern",
    "fill-in",
    "arrange",
    "fourth option",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
