import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 3 — imported from "Lesson Plan.pdf", pages 675–699.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: example, pronunciation, usage, pattern, arrange, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, badge description, completion requirement.
// Easy mode: the activities (matching, multiple choice, fill in the blanks,
// arrange the words, speaking, assessment) are from the Waray speaker
// questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf), copied
// exactly; each is marked "// From speaker questionnaire, item #N". The
// inferred drafts they replaced are in docs/easy-mode-removed/waray-lesson3.md.

export const warayLesson3: StructuredLesson = {
  lessonId: "waray_3",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 3,
  title: "Numbers and Counting",
  level: "Beginner",
  unit: "Unit 1 – Fundamentals",
  estimatedDuration: "25–35 minutes",
  prerequisite: "Lesson 2 – Common Expressions and Responses",
  languageVariety: "Western Samar Waray",
  intro: [
    "Lesson Description:",
    "In this lesson, learners will become familiar with basic Waray numbers and counting expressions. They will learn how to count from one to twenty, recognize commonly used larger numbers, and use numbers in simple everyday conversations.",
    "Numbers are important in daily communication. They are used when telling someone's age, counting objects, asking about quantities, giving prices, and sharing numerical information.",
    "A. Why Learn Numbers and Counting?",
    "Numbers are part of everyday communication. People use them when shopping, counting objects, telling time, discussing age, and sharing information.",
    "For example, you may need to tell someone how old you are, ask how many items they have, or understand the price of something.",
    "Learning numbers in Waray will help you understand and participate in these everyday situations.",
    "B. What You Will Learn",
    "In this lesson, you will learn:",
    "• Basic numbers from one to ten.",
    "• Numbers from eleven to twenty.",
    "• Commonly used tens and larger numbers.",
    "• How to ask how many or how much.",
    "• How to express your age.",
    "• How to use numbers when discussing quantities and prices.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize and pronounce basic Waray numbers.",
    "Count from one to twenty in Waray.",
    "Identify commonly used tens and larger numbers.",
    "Ask and answer questions involving quantities.",
    "Express their age using Waray numbers.",
    "Use numbers when discussing prices and quantities.",
    "Participate in simple conversations involving numbers.",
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
        prompt: "What is the Waray word for the number 6?",
        options: [
          { key: "A", text: "Pito" },
          { key: "B", text: "Unom" },
          { key: "C", text: "Lima" },
          { key: "D", text: "Walo" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #10.
      {
        id: 2,
        prompt: "What is the correct Waray translation of 15?",
        options: [
          { key: "A", text: "Katorse" },
          { key: "B", text: "Disisais" },
          { key: "C", text: "Kinse" },
          { key: "D", text: "Trese" },
        ],
        answerKey: "C",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate the Sentences",
      kind: "translate",
      instructions: "Translate the following English sentences into Waray.",
      items: [
        "I am eighteen years old.",
        "I have two books.",
        "There are five students.",
        "How old are you?",
        "How much is this?",
      ],
    },
    {
      title: "Number Practice",
      kind: "other",
      instructions: "Write the Waray equivalent of each number.",
      items: [
        "Number | Your Answer",
        "1 | __________",
        "4 | __________",
        "6 | __________",
        "8 | __________",
        "10 | __________",
        "12 | __________",
        "15 | __________",
        "18 | __________",
        "20 | __________",
        "30 | __________",
      ],
    },
    {
      title: "Personal Practice",
      kind: "other",
      instructions: "Answer the following questions using your own information.",
      items: [
        "Pira na an imo edad?",
        "Pira an libro nga aada ha imo?",
        "Pira an tawo ha iyo panimalay?",
      ],
      note: "Try answering each question in Waray using the numbers you learned.",
    },
  ],
  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (docs/waray/Waray Questionnaire.pdf), item #1: the pairs
  // follow its answer key's letters; its unused Column B options are the
  // distractors. The items replaced are in docs/easy-mode-removed/waray-lesson3.md.
  matchActivity: {
    title: "Number Matching",
    instructions: "Match each number with its correct Waray translation.",
    pairs: [
      { id: "1", term: "Five", answer: "Lima" },
      { id: "2", term: "Ten", answer: "Napulo" },
      { id: "3", term: "Three", answer: "Tulo" },
      { id: "4", term: "Eight", answer: "Walo" },
      { id: "5", term: "Two", answer: "Duha" },
    ],
    distractors: ["Siyam","Pito","Upat"],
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
        prompt: "What is 12 in Waray?",
        options: [
          { key: "A", text: "Onse" },
          { key: "B", text: "Dose" },
          { key: "C", text: "Trese" },
          { key: "D", text: "Katorse" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #3.
      {
        id: 2,
        prompt: "What is 25 in Waray?",
        options: [
          { key: "A", text: "Baynte singko" },
          { key: "B", text: "Traynta" },
          { key: "C", text: "Baynte" },
          { key: "D", text: "Kinse" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire, item #4.
      {
        id: 3,
        prompt: "What is 100 in Waray?",
        options: [
          { key: "A", text: "Usa ka yukot" },
          { key: "B", text: "Usa ka gatos" },
          { key: "C", text: "Napulo" },
          { key: "D", text: "Singkwenta" },
        ],
        answerKey: "B",
      },
    ],
  },
  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own choices from the questionnaire.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete the sentence using the correct Waray number from the choices.",
    items: [
      // From speaker questionnaire, item #5.
      {
        id: "1",
        sentence: "20 = __________",
        answer: "Baynte",
        wordBank: ["Lima","Baynte","Pito","Napulo","Siyam","Trese"],
      },
      // From speaker questionnaire, item #6.
      {
        id: "2",
        sentence: "__________ anyos ako.",
        hint: "18",
        answer: "Disiotso",
        wordBank: ["Kinse","Disiotso","Baynte","Disisais","Dose","Onse","Trese"],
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
    badge: {"name":"Waray Number Explorer Badge","description":"Awarded after successfully completing Lesson 3."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "To complete Lesson 3, learners should:",
    "Review the number vocabulary.",
    "Practice counting from one to twenty.",
    "Complete the useful phrases exercises.",
    "Read and understand the guided conversations.",
    "Complete all required practice activities.",
    "Achieve at least 70% in the lesson assessment.",
    "In this lesson, you learned basic Waray numbers and counting expressions.",
    "You learned how to:",
    "Count from one to ten.",
    "Recognize numbers from eleven to twenty.",
    "Identify commonly used larger numbers.",
    "Ask about age and quantities.",
    "Express your age.",
    "Use numbers when discussing prices and everyday objects.",
  ],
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
        words: ["disiotso","anyos","ako"],
        answer: ["disiotso","anyos","ako"],
        display: "Disiotso anyos ako.",
        meaning: "I am eighteen years old.",
        distractors: ["kinse","kamo"],
      },
    ],
  },
  // Speaking (Easy mode: 1 phrase, the speaker questionnaire's item #8).
  // The phrases replaced are in docs/easy-mode-removed/waray-lesson3.md.
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_3",
    phrases: [
      // From speaker questionnaire, item #8.
      {
        id: "1",
        text: "Usa, duha, tulo, upat, lima.",
        meaning: "1, 2, 3, 4, 5",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Asking Someone's Age.",
    lead: "You can begin by saying:",
    line: "Pira na an imo edad?",
    translation: "How old are you?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Usa",
      meaning: "One",
      pronunciation: "u-sa",
      usage: "Number: 1",
      example: [
        {
          speaker: "A",
          text: "May-ada, kinse pesos.",
          translation: "Yes, there is one for fifteen pesos.",
        },
        {
          speaker: "B",
          text: "Sige, usa la.",
          translation: "Okay, just one.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/usa.aac"),
    },
    {
      term: "Duha",
      meaning: "Two",
      pronunciation: "du-ha",
      usage: "Number: 2",
      example: [
        {
          speaker: "A",
          text: "Disisais anyos ako.",
          translation: "I am sixteen years old.",
        },
        {
          speaker: "B",
          text: "Ah, duha ka tuig an aton diperensya.",
          translation: "Ah, there is a two-year difference between us.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/duha.aac"),
    },
    {
      term: "Tulo",
      meaning: "Three",
      pronunciation: "tu-lo",
      usage: "Number: 3",
      example: [
        {
          speaker: "",
          text: "Tulo nga libro",
          translation: "Three books",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/tulo.aac"),
    },
    {
      term: "Upat",
      meaning: "Four",
      pronunciation: "u-pat",
      usage: "Number: 4",
      example: [
        {
          speaker: "",
          text: "Upat nga tawo",
          translation: "Four people",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/upat.aac"),
    },
    {
      term: "Lima",
      meaning: "Five",
      pronunciation: "li-ma",
      usage: "Number: 5",
      example: [
        {
          speaker: "A",
          text: "Pira an lapis ha lamesa?",
          translation: "How many pencils are on the table?",
        },
        {
          speaker: "B",
          text: "Lima an lapis.",
          translation: "There are five pencils.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/lima.aac"),
    },
    {
      term: "Unom",
      meaning: "Six",
      pronunciation: "u-nom",
      usage: "Number: 6",
      audioUrl: require("../../assets/audio/Lesson Waray/unom.aac"),
    },
    {
      term: "Pito",
      meaning: "Seven",
      pronunciation: "pi-to",
      usage: "Number: 7",
      audioUrl: require("../../assets/audio/Lesson Waray/pito.aac"),
    },
    {
      term: "Walo",
      meaning: "Eight",
      pronunciation: "wa-lo",
      usage: "Number: 8",
      audioUrl: require("../../assets/audio/Lesson Waray/walo.aac"),
    },
    {
      term: "Siyam",
      meaning: "Nine",
      pronunciation: "si-yam",
      usage: "Number: 9",
      audioUrl: require("../../assets/audio/Lesson Waray/siyam.aac"),
    },
    {
      term: "Napulo",
      meaning: "Ten",
      pronunciation: "na-pu-lo",
      usage: "Number: 10",
      example: [
        {
          speaker: "",
          text: "Napulo nga estudyante",
          translation: "Ten students",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/napulo.aac"),
    },
    {
      term: "Onse",
      meaning: "Eleven",
      pronunciation: "on-se",
      usage: "Number: 11",
      audioUrl: require("../../assets/audio/Lesson Waray/onse.aac"),
    },
    {
      term: "Dose",
      meaning: "Twelve",
      pronunciation: "do-se",
      usage: "Number: 12",
      audioUrl: require("../../assets/audio/Lesson Waray/dose.aac"),
    },
    {
      term: "Trese",
      meaning: "Thirteen",
      pronunciation: "tre-se",
      usage: "Number: 13",
      audioUrl: require("../../assets/audio/Lesson Waray/trese.aac"),
    },
    {
      term: "Katorse",
      meaning: "Fourteen",
      pronunciation: "ka-tor-se",
      usage: "Number: 14",
      audioUrl: require("../../assets/audio/Lesson Waray/katorse.aac"),
    },
    {
      term: "Kinse",
      meaning: "Fifteen",
      pronunciation: "kin-se",
      usage: "Number: 15",
      example: [
        {
          speaker: "A",
          text: "May-ada ka mas barato?",
          translation: "Do you have something cheaper?",
        },
        {
          speaker: "B",
          text: "May-ada, kinse pesos.",
          translation: "Yes, there is one for fifteen pesos.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/kinse.aac"),
    },
    {
      term: "Disisais",
      meaning: "Sixteen",
      pronunciation: "di-si-sais",
      usage: "Number: 16",
      example: [
        {
          speaker: "A",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
        {
          speaker: "B",
          text: "Disisais anyos ako.",
          translation: "I am sixteen years old.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/disisais.aac"),
    },
    {
      term: "Disisiete",
      meaning: "Seventeen",
      pronunciation: "di-si-sye-te",
      usage: "Number: 17",
      audioUrl: require("../../assets/audio/Lesson Waray/disisiete.aac"),
    },
    {
      term: "Disiotso",
      meaning: "Eighteen",
      pronunciation: "di-syot-so",
      usage: "Number: 18",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/disiotso.aac"),
    },
    {
      term: "Disinuebe",
      meaning: "Nineteen",
      pronunciation: "di-si-nwe-be",
      usage: "Number: 19",
      audioUrl: require("../../assets/audio/Lesson Waray/disinuebe.aac"),
    },
    {
      term: "Baynte",
      meaning: "Twenty",
      pronunciation: "bayn-te",
      usage: "Number: 20",
      example: [
        {
          speaker: "A",
          text: "Pira ini nga notebook?",
          translation: "How much is this notebook?",
        },
        {
          speaker: "B",
          text: "Baynte pesos.",
          translation: "Twenty pesos.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/baynte.aac"),
    },
    {
      term: "Traynta",
      meaning: "Thirty",
      pronunciation: "tray-nta",
      usage: "Number: 30",
      audioUrl: require("../../assets/audio/Lesson Waray/traynta.aac"),
    },
    {
      term: "Kwarenta",
      meaning: "Forty",
      pronunciation: "kwa-ren-ta",
      usage: "Number: 40",
      audioUrl: require("../../assets/audio/Lesson Waray/kwarenta.aac"),
    },
    {
      term: "Singkwenta",
      meaning: "Fifty",
      pronunciation: "sing-kwen-ta",
      usage: "Number: 50",
      example: [
        {
          speaker: "",
          text: "May-ada ako singkwenta pesos.",
          translation: "I have fifty pesos.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/singkwenta.aac"),
    },
    {
      term: "Saisenta",
      meaning: "Sixty",
      pronunciation: "sa-i-sen-ta",
      usage: "Number: 60",
      audioUrl: require("../../assets/audio/Lesson Waray/saisenta.aac"),
    },
    {
      term: "Sitenta",
      meaning: "Seventy",
      pronunciation: "si-ten-ta",
      usage: "Number: 70",
      audioUrl: require("../../assets/audio/Lesson Waray/sitenta.aac"),
    },
    {
      term: "Otsenta",
      meaning: "Eighty",
      pronunciation: "ot-sen-ta",
      usage: "Number: 80",
      audioUrl: require("../../assets/audio/Lesson Waray/otsenta.aac"),
    },
    {
      term: "Nobenta",
      meaning: "Ninety",
      pronunciation: "no-ben-ta",
      usage: "Number: 90",
      audioUrl: require("../../assets/audio/Lesson Waray/nobenta.aac"),
    },
    {
      term: "Usa ka gatos",
      meaning: "One hundred",
      pronunciation: "u-sa ka ga-tos",
      usage: "Number: 100",
      example: [
        {
          speaker: "",
          text: "May-ada ako usa ka gatos nga pesos.",
          translation: "I have one hundred pesos.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/usa ka gatos.aac"),
    },
    {
      term: "Usa ka yukot",
      meaning: "One thousand",
      pronunciation: "u-sa ka yu-kot",
      usage: "Number: 1,000",
      audioUrl: require("../../assets/audio/Lesson Waray/usa ka yukot.aac"),
    },
    {
      term: "Numero",
      meaning: "Number",
      pronunciation: "nu-me-ro",
      usage: "Used when counting.",
    },
    {
      term: "Pira?",
      meaning: "How many?",
      pronunciation: "pi-ra",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/pira.aac"),
    },
    {
      term: "Pira?",
      meaning: "How much?",
      pronunciation: "pi-ra",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/pira.aac"),
    },
    {
      term: "Edad",
      meaning: "Age",
      pronunciation: "e-dad",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/edad.aac"),
    },
    {
      term: "Anyos",
      meaning: "Years old",
      pronunciation: "an-yos",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/anyos.aac"),
    },
    {
      term: "Damo",
      meaning: "Many",
      pronunciation: "da-mo",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/damo.aac"),
    },
    {
      term: "Pipira",
      meaning: "Few",
      pronunciation: "pi-pi-ra",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/pipira.aac"),
    },
    {
      term: "Ngatanan",
      meaning: "All",
      pronunciation: "nga-ta-nan",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/ngatanan.aac"),
    },
    {
      term: "Kada",
      meaning: "Each",
      pronunciation: "ka-da",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/kada.aac"),
    },
    {
      term: "Dugang",
      meaning: "More",
      pronunciation: "du-gang",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/dugang.aac"),
    },
    {
      term: "Kulang",
      meaning: "Less",
      pronunciation: "ku-lang",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/kulang.aac"),
    },
  ],
  greetings: [
    {
      term: "Numero",
      meaning: "Number",
      pronunciation: "nu-me-ro",
      usage: "Used when counting.",
    },
    {
      term: "Pira?",
      meaning: "How many?",
      pronunciation: "pi-ra",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/pira.aac"),
    },
    {
      term: "Pira?",
      meaning: "How much?",
      pronunciation: "pi-ra",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/pira.aac"),
    },
    {
      term: "Edad",
      meaning: "Age",
      pronunciation: "e-dad",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/edad.aac"),
    },
    {
      term: "Anyos",
      meaning: "Years old",
      pronunciation: "an-yos",
      usage: "Used when counting.",
      example: [
        {
          speaker: "A",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
        {
          speaker: "B",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/anyos.aac"),
    },
    {
      term: "Damo",
      meaning: "Many",
      pronunciation: "da-mo",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/damo.aac"),
    },
    {
      term: "Pipira",
      meaning: "Few",
      pronunciation: "pi-pi-ra",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/pipira.aac"),
    },
    {
      term: "Ngatanan",
      meaning: "All",
      pronunciation: "nga-ta-nan",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/ngatanan.aac"),
    },
    {
      term: "Kada",
      meaning: "Each",
      pronunciation: "ka-da",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/kada.aac"),
    },
    {
      term: "Dugang",
      meaning: "More",
      pronunciation: "du-gang",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/dugang.aac"),
    },
    {
      term: "Kulang",
      meaning: "Less",
      pronunciation: "ku-lang",
      usage: "Used when counting.",
      audioUrl: require("../../assets/audio/Lesson Waray/kulang.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Saying Your Age",
      pattern: "Number + anyos ako.",
      examples: [
        "Kinse anyos ako.",
        "Disisais anyos ako.",
        "Baynte anyos ako.",
      ],
    },
    {
      label: "Pattern 2: Counting Objects",
      pattern: "Number + nga libro",
      examples: [
        "Usa nga libro",
        "Duha nga libro",
        "Tulo nga libro",
      ],
    },
    {
      label: "Pattern 3: Asking How Many",
      pattern: "Pira + Who or what?",
      examples: [
        "Pira hira?",
        "Pira ini?",
        "Pira kamo?",
      ],
    },
  ],
  sentences: [
    {
      text: "Pira?",
      meaning: "How many?",
      audioUrl: require("../../assets/audio/Lesson Waray/pira.aac"),
    },
    {
      text: "Pira hira?",
      meaning: "How many are there?",
    },
    {
      text: "Pira an imo aada?",
      meaning: "How many do you have?",
    },
    {
      text: "Pira ini?",
      meaning: "How much is this?",
      audioUrl: require("../../assets/audio/Lesson Waray/pira ini.aac"),
    },
    {
      text: "Pira kamo?",
      meaning: "How many are you?",
    },
    {
      text: "Pira an tawo?",
      meaning: "How many people are there?",
    },
    {
      text: "Pira na an imo edad?",
      meaning: "How old are you?",
      audioUrl: require("../../assets/audio/Lesson Waray/pera na an imo edad.aac"),
    },
    {
      text: "Disiotso anyos ako.",
      meaning: "I am eighteen years old.",
      audioUrl: require("../../assets/audio/Lesson Waray/disiotso anyos ako.aac"),
    },
    {
      text: "Baynte anyos ako.",
      meaning: "I am twenty years old.",
    },
    {
      text: "Kinse anyos ako.",
      meaning: "I am fifteen years old.",
    },
    {
      text: "Usa nga libro",
      meaning: "One book",
    },
    {
      text: "Duha nga libro",
      meaning: "Two books",
    },
    {
      text: "Tulo nga libro",
      meaning: "Three books",
    },
    {
      text: "Upat nga tawo",
      meaning: "Four people",
    },
    {
      text: "Lima nga bata",
      meaning: "Five children",
    },
    {
      text: "Napulo nga estudyante",
      meaning: "Ten students",
    },
    {
      text: "Napulo ka pesos.",
      meaning: "It costs ten pesos.",
    },
    {
      text: "Baynte pesos.",
      meaning: "It costs twenty pesos.",
      audioUrl: require("../../assets/audio/Lesson Waray/baynte pesos.aac"),
    },
    {
      text: "May-ada ako singkwenta pesos.",
      meaning: "I have fifty pesos.",
    },
    {
      text: "May-ada ako usa ka gatos nga pesos.",
      meaning: "I have one hundred pesos.",
    },
    {
      text: "Upat nga libro",
      meaning: "Four books",
    },
    {
      text: "Lima nga libro",
      meaning: "Five books",
    },
    {
      text: "Disisais anyos ako.",
      meaning: "I am sixteen years old.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Asking Someone's Age",
      lines: [
        {
          speaker: "Ana",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
          audioUrl: require("../../assets/audio/Lesson Waray/pera na an imo edad.aac"),
        },
        {
          speaker: "Maria",
          text: "Disiotso anyos ako. Ikaw?",
          translation: "I am eighteen years old. And you?",
        },
        {
          speaker: "Ana",
          text: "Disisais anyos ako.",
          translation: "I am sixteen years old.",
        },
        {
          speaker: "Maria",
          text: "Ah, duha ka tuig an aton diperensya.",
          translation: "Ah, there is a two-year difference between us.",
        },
      ],
      situation: "Asking about someone's age. Expressing age using numbers. Understanding simple numerical differences.",
    },
    {
      title: "Conversation 2: Counting Objects",
      lines: [
        {
          speaker: "Juan",
          text: "Pira an lapis ha lamesa?",
          translation: "How many pencils are on the table?",
        },
        {
          speaker: "Pedro",
          text: "Lima an lapis.",
          translation: "There are five pencils.",
        },
        {
          speaker: "Juan",
          text: "May-ada ka pa iba?",
          translation: "Do you have more?",
        },
        {
          speaker: "Pedro",
          text: "Oo, may-ada pa ako duha.",
          translation: "Yes, I have two more.",
        },
        {
          speaker: "Juan",
          text: "Salamat!",
          translation: "Thank you!",
          audioUrl: require("../../assets/audio/Lesson Waray/salamat.aac"),
        },
      ],
      situation: "Asking about quantities. Counting objects. Using numbers in simple exchanges.",
    },
    {
      title: "Conversation 3: Buying Something",
      lines: [
        {
          speaker: "Maria",
          text: "Pira ini nga notebook?",
          translation: "How much is this notebook?",
        },
        {
          speaker: "Vendor",
          text: "Baynte pesos.",
          translation: "Twenty pesos.",
          audioUrl: require("../../assets/audio/Lesson Waray/baynte pesos.aac"),
        },
        {
          speaker: "Maria",
          text: "May-ada ka mas barato?",
          translation: "Do you have something cheaper?",
        },
        {
          speaker: "Vendor",
          text: "May-ada, kinse pesos.",
          translation: "Yes, there is one for fifteen pesos.",
        },
        {
          speaker: "Maria",
          text: "Sige, usa la.",
          translation: "Okay, just one.",
        },
        {
          speaker: "Vendor",
          text: "Salamat!",
          translation: "Thank you!",
          audioUrl: require("../../assets/audio/Lesson Waray/salamat.aac"),
        },
      ],
      situation: "Asking about prices. Understanding number expressions. Using numbers while shopping.",
    },
  ],
  languageNotes: [
    {
      title: "A. Counting from One to Ten",
      body: [
        "The first step in learning Waray numbers is memorizing the numbers from one to ten.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "One",
            right: "Usa",
          },
          {
            left: "Two",
            right: "Duha",
          },
          {
            left: "Three",
            right: "Tulo",
          },
          {
            left: "Four",
            right: "Upat",
          },
          {
            left: "Five",
            right: "Lima",
          },
          {
            left: "Six",
            right: "Unom",
          },
          {
            left: "Seven",
            right: "Pito",
          },
          {
            left: "Eight",
            right: "Walo",
          },
          {
            left: "Nine",
            right: "Siyam",
          },
          {
            left: "Ten",
            right: "Napulo",
          },
        ],
      },
    },
    {
      title: "A. Counting from One to Ten",
      body: [
        "Example: Counting Everyday Objects",
        "Imagine that you have several objects in front of you.",
      ],
      examples: [
        {
          text: "One book",
          meaning: "Usa nga libro",
        },
        {
          text: "Two books",
          meaning: "Duha nga libro",
        },
        {
          text: "Three books",
          meaning: "Tulo nga libro",
        },
        {
          text: "Four books",
          meaning: "Upat nga libro",
        },
        {
          text: "Five books",
          meaning: "Lima nga libro",
        },
      ],
    },
    {
      title: "A. Counting from One to Ten",
      body: [
        "Practice:",
        "Look around your surroundings and count five different objects using Waray numbers.",
      ],
    },
    {
      title: "B. Counting from Eleven to Twenty",
      body: [
        "After learning the basic numbers, practice counting from eleven to twenty.",
      ],
      table: {
        leftHeading: "Number",
        rightHeading: "Waray",
        rows: [
          {
            left: "11",
            right: "Onse",
          },
          {
            left: "12",
            right: "Dose",
          },
          {
            left: "13",
            right: "Trese",
          },
          {
            left: "14",
            right: "Katorse",
          },
          {
            left: "15",
            right: "Kinse",
          },
          {
            left: "16",
            right: "Disisais",
          },
          {
            left: "17",
            right: "Disisiete",
          },
          {
            left: "18",
            right: "Disiotso",
          },
          {
            left: "19",
            right: "Disinuebe",
          },
          {
            left: "20",
            right: "Baynte",
          },
        ],
      },
    },
    {
      title: "B. Counting from Eleven to Twenty",
      body: [
        "A: Pira an libro nga aada ha lamesa?",
        "B: Kinse nga libro.",
        "English:",
        "A: How many books are on the table?",
        "B: Fifteen books.",
      ],
    },
    {
      title: "C. Asking and Answering About Age",
      body: [
        "Numbers are often used when introducing yourself and asking other people about their age.",
        "Question:",
        "Pira na an imo edad?",
        "English Translation:",
        "How old are you?",
        "Response:",
        "Disiotso anyos ako.",
        "English Translation:",
        "I am eighteen years old.",
        "Additional Examples:",
      ],
      examples: [
        {
          text: "Kinse anyos ako.",
          meaning: "I am fifteen years old.",
        },
        {
          text: "Baynte anyos ako.",
          meaning: "I am twenty years old.",
        },
        {
          text: "Disisais anyos ako.",
          meaning: "I am sixteen years old.",
        },
      ],
    },
    {
      title: "D. Asking About Quantities",
      body: [
        "You can use pira to ask how many or how much something is, depending on the context.",
      ],
      examples: [
        {
          text: "Example 1",
          meaning: "Counting People",
        },
      ],
    },
    {
      title: "D. Asking About Quantities",
      body: [
        "A: Pira kamo?",
        "B: Duha kami.",
        "English:",
        "A: How many are you?",
        "B: There are two of us.",
      ],
      examples: [
        {
          text: "Example 2",
          meaning: "Counting Objects",
        },
      ],
    },
    {
      title: "D. Asking About Quantities",
      body: [
        "A: Pira an mansanas?",
        "B: Lima.",
        "English:",
        "A: How many apples are there?",
        "B: Five.",
      ],
    },
    {
      title: "E. Using Numbers When Shopping",
      body: [
        "Numbers are useful when buying things because they help you understand prices and quantities.",
        "A: Pira ini?",
        "B: Baynte pesos.",
        "A: Sige, usa la.",
        "English:",
        "A: How much is this?",
        "B: Twenty pesos.",
        "A: Okay, just one.",
      ],
    },
    {
      title: "A. Numbers from One to Ten",
      body: [
        "Start by learning the basic Waray numbers. These are the foundation for counting.",
        "Learning Tip:",
        "Practice saying the numbers in order several times. Once you can remember them, try counting objects around you using Waray.",
      ],
    },
    {
      title: "B. Numbers from Eleven to Twenty",
      body: [
        "The following forms are commonly encountered in everyday Philippine speech. Some are Spanish-derived number words used in Waray conversations.",
        "Learning Tip:",
        "Listen carefully to the syllables when practicing these numbers. Some number words may have spelling or pronunciation variations in different communities.",
      ],
    },
    {
      title: "C. Commonly Used Larger Numbers",
      body: [
        "The following forms are useful when discussing larger quantities. Waray speakers may also use Spanish-derived or other familiar number forms depending on context.",
        "Important Note:",
        "Number systems and everyday number usage can vary among Waray-speaking communities. The larger-number forms above are candidate teaching forms and should be checked by a Western Samar language evaluator, especially before teaching compound numbers as fixed patterns.",
      ],
    },
    {
      title: "B. Expressing Your Age",
      body: [
        "Pattern to Remember:",
        "To express your age:",
        "[Number] + anyos ako.",
        "Examples:",
        "• English: I am sixteen years old.",
        "• Waray: Disisais anyos ako.",
        "• English: I am eighteen years old.",
        "• Waray: Disiotso anyos ako.",
      ],
    },
    {
      title: "C. Counting Objects",
      body: [
        "Learning Tip:",
        "The word nga connects a number with the noun being counted in these examples.",
      ],
    },
    {
      title: "D. Talking About Prices",
      body: [
        "These examples introduce common price expressions. Actual sentence construction may vary depending on the speaker and situation.",
      ],
    },
  ],
  inferredFields: [
    "example",
    "pronunciation",
    "usage",
    "pattern",
    "arrange",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
