import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 7 — imported from "Lesson Plan.pdf", pages 744–757.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, fill-in, arrange, fourth option, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, completion requirement.
// Easy mode: the activities (matching, multiple choice, fill in the blanks,
// arrange the words, speaking, assessment) are from the Waray speaker
// questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf), copied
// exactly; each is marked "// From speaker questionnaire, item #N". The
// inferred drafts they replaced are in docs/easy-mode-removed/waray-lesson7.md.

export const warayLesson7: StructuredLesson = {
  lessonId: "waray_7",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 7,
  title: "Colors and Shapes",
  level: "Beginner",
  unit: "Unit 2 – Everyday Vocabulary",
  estimatedDuration: "30–40 minutes",
  prerequisite: "Lessons 1–6",
  intro: [
    "Colors and shapes help us describe the things we see every day. We use them when identifying objects, describing clothing, choosing items, and explaining what something looks like.",
    "In this lesson, you will learn common Waray words for colors and basic shapes. You will also practice describing objects using simple Waray sentences.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common colors in Waray.",
    "Recognize basic geometric shapes and their Waray equivalents.",
    "Ask and answer simple questions about the color of an object.",
    "Describe familiar objects using color and shape vocabulary.",
    "Construct simple sentences describing objects around them.",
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
        prompt: "What does \"Busag an akon bado\" mean?",
        options: [
          { key: "A", text: "My shirt is black." },
          { key: "B", text: "My shirt is white." },
          { key: "C", text: "My shirt is red." },
          { key: "D", text: "My shirt is blue." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #10.
      {
        id: 2,
        prompt: "What does \"Gutiay an libro\" mean?",
        options: [
          { key: "A", text: "The book is big." },
          { key: "B", text: "The book is new." },
          { key: "C", text: "The book is small." },
          { key: "D", text: "The book is old." },
        ],
        answerKey: "C",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following sentences into Waray.",
      items: [
        "This is red.",
        "What color is this?",
        "The ball is round.",
        "The book is small.",
        "The sky is blue.",
      ],
    },
    {
      title: "Describe the Objects Around You",
      kind: "open",
      instructions: "Look around your room or classroom. Choose three objects and describe each one in Waray.\nFor each object, provide:",
      items: [
        "Object name",
        "Color",
        "Shape, if applicable",
        "One complete descriptive sentence",
      ],
      note: "Example:\nObject: Ball\nColor: Pula\nShape: Sirkulo\nSentence: Pula an bola.",
    },
  ],
  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (docs/waray/Waray Questionnaire.pdf), item #1: the pairs
  // follow its answer key's letters; its unused Column B options are the
  // distractors. The items replaced are in docs/easy-mode-removed/waray-lesson7.md.
  matchActivity: {
    title: "Match the Colors",
    instructions: "Match each English color with its correct Waray equivalent.",
    pairs: [
      { id: "1", term: "Red", answer: "Pula" },
      { id: "2", term: "Pink", answer: "Rosas" },
      { id: "3", term: "Green", answer: "Berde" },
      { id: "4", term: "Black", answer: "Itom" },
      { id: "5", term: "White", answer: "Busag" },
    ],
    distractors: ["Asul","Dulaw","Lila"],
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
        prompt: "What is the Waray word for a circle?",
        options: [
          { key: "A", text: "Lidong", audioUrl: require("../../assets/audio/waray/L07 Lidong.aac") },
          { key: "B", text: "Kuwadrado" },
          { key: "C", text: "Trayanggulo" },
          { key: "D", text: "Rektanggulo" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire, item #3.
      {
        id: 2,
        prompt: "What does \"Dako\" mean?",
        options: [
          { key: "A", text: "Small" },
          { key: "B", text: "Old" },
          { key: "C", text: "Big" },
          { key: "D", text: "New" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire, item #4.
      {
        id: 3,
        prompt: "What is the Waray word for triangle?",
        options: [
          { key: "A", text: "Oblong" },
          { key: "B", text: "Trayanggulo" },
          { key: "C", text: "Kuwadrado" },
          { key: "D", text: "Lidong", audioUrl: require("../../assets/audio/waray/L07 Lidong.aac") },
        ],
        answerKey: "B",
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
    badge: {"name":"Color and Shape Explorer Badge","description":"Awarded to learners who successfully identify common colors and shapes and use them to describe familiar objects in Waray."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Identify common colors in Waray.",
    "Recognize basic geometric shapes.",
    "Ask and answer questions about colors and shapes.",
    "Describe familiar objects using simple Waray sentences.",
    "Use basic descriptive vocabulary in everyday communication.",
  ],
  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own choices from the questionnaire.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete the sentence using the correct word from the choices.",
    items: [
      // From speaker questionnaire, item #5.
      {
        id: "1",
        sentence: "An bag __________.",
        hint: "The bag is black.",
        answer: "Itom",
        wordBank: ["Itom","Busag","Pula","Asul","Dulaw","Berde"],
      },
      // From speaker questionnaire, item #6.
      {
        id: "2",
        sentence: "__________ an libro.",
        hint: "The book is small.",
        answer: "Gutiay",
        wordBank: ["Dako","Gutiay","Bag-o","Daan","Pula","Itom"],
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
        words: ["pula","ini"],
        answer: ["pula","ini"],
        display: "Pula ini.",
        meaning: "This is red.",
        distractors: ["asul","an","bola"],
      },
    ],
  },
  // Speaking (Easy mode: 1 phrase, the speaker questionnaire's item #8).
  // The phrases replaced are in docs/easy-mode-removed/waray-lesson7.md.
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_7",
    phrases: [
      // From speaker questionnaire, item #8.
      {
        id: "1",
        text: "Ano nga kolor ini?",
        meaning: "What color is this?",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Asking About Colors.",
    lead: "You can begin by saying:",
    line: "Ano nga kolor ini?",
    translation: "What color is this?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Kulor",
      meaning: "Color",
      pronunciation: "ku-LOR",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "A",
          text: "Ano nga kolor ini?",
          translation: "What color is this?",
        },
        {
          speaker: "B",
          text: "Pula ini.",
          translation: "This is red.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/kulor.aac"),
    },
    {
      term: "Pula",
      meaning: "Red",
      pronunciation: "PU-la",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "A",
          text: "Pula ini.",
          translation: "This is red.",
        },
        {
          speaker: "B",
          text: "Ngan ini?",
          translation: "And this one?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Pula.aac"),
    },
    {
      term: "Asul",
      meaning: "Blue",
      pronunciation: "A-sul",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "A",
          text: "Ngan ini?",
          translation: "And this one?",
        },
        {
          speaker: "B",
          text: "Asul ini.",
          translation: "This is blue.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Asul.aac"),
    },
    {
      term: "Dilaw",
      meaning: "Yellow",
      pronunciation: "di-LAW",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "",
          text: "Dilaw an bulak.",
          translation: "The flower is yellow.",
        },
      ],
    },
    {
      term: "Berde",
      meaning: "Green",
      pronunciation: "BER-de",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "",
          text: "Berde an banwa.",
          translation: "The grass is green.",
        },
      ],
    },
    {
      term: "Itom",
      meaning: "Black",
      pronunciation: "I-tom",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "A",
          text: "Ano an kolor han imo bag?",
          translation: "What is the color of your bag?",
        },
        {
          speaker: "B",
          text: "Itom an akon bag.",
          translation: "My bag is black.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Itom.aac"),
    },
    {
      term: "Puti",
      meaning: "White",
      pronunciation: "PU-ti",
      usage: "From this lesson's word list: colors.",
      example: [
        {
          speaker: "",
          text: "Puti an akon baro.",
          translation: "My shirt is white.",
        },
      ],
    },
    {
      term: "Kayumanggi",
      meaning: "Brown",
      pronunciation: "ka-yu-MANG-gi",
      usage: "From this lesson's word list: colors.",
    },
    {
      term: "Kahel",
      meaning: "Orange",
      pronunciation: "ka-HEL",
      usage: "From this lesson's word list: colors.",
    },
    {
      term: "Rosas",
      meaning: "Pink",
      pronunciation: "RO-sas",
      usage: "From this lesson's word list: colors.",
    },
    {
      term: "Lila",
      meaning: "Purple",
      pronunciation: "LI-la",
      usage: "From this lesson's word list: colors.",
    },
    {
      term: "Abuhin",
      meaning: "Gray",
      pronunciation: "a-BU-hin",
      usage: "From this lesson's word list: colors.",
    },
    {
      term: "Porma",
      meaning: "Shape",
      pronunciation: "POR-ma",
      usage: "From this lesson's word list: basic shapes.",
      example: [
        {
          speaker: "A",
          text: "Ano nga porma ini?",
          translation: "What shape is this?",
        },
        {
          speaker: "B",
          text: "Sirkulo ini.",
          translation: "This is a circle.",
        },
      ],
    },
    {
      term: "Sirkulo",
      meaning: "Circle",
      pronunciation: "sir-KU-lo",
      usage: "From this lesson's word list: basic shapes.",
      example: [
        {
          speaker: "A",
          text: "Sirkulo ini.",
          translation: "This is a circle.",
        },
        {
          speaker: "B",
          text: "Ngan ini nga usa?",
          translation: "And this one?",
        },
      ],
    },
    {
      term: "Kuwadrado",
      meaning: "Square",
      pronunciation: "kwa-dra-DO",
      usage: "From this lesson's word list: basic shapes.",
      example: [
        {
          speaker: "",
          text: "Kuwadrado ini.",
          translation: "This is a square.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Kwadrado.aac"),
    },
    {
      term: "Rektanggulo",
      meaning: "Rectangle",
      pronunciation: "rek-tang-GU-lo",
      usage: "From this lesson's word list: basic shapes.",
    },
    {
      term: "Trayanggulo",
      meaning: "Triangle",
      pronunciation: "tra-yang-GU-lo",
      usage: "From this lesson's word list: basic shapes.",
      example: [
        {
          speaker: "A",
          text: "Ngan ini nga usa?",
          translation: "And this one?",
        },
        {
          speaker: "B",
          text: "Trayanggulo ini.",
          translation: "This is a triangle.",
        },
      ],
    },
    {
      term: "Ovalo",
      meaning: "Oval",
      pronunciation: "o-VA-lo",
      usage: "From this lesson's word list: basic shapes.",
    },
    {
      term: "Bitoon",
      meaning: "Star",
      pronunciation: "bi-TO-on",
      usage: "From this lesson's word list: basic shapes.",
    },
    {
      term: "Kasingkasing",
      meaning: "Heart",
      pronunciation: "ka-sing-KA-sing",
      usage: "From this lesson's word list: basic shapes.",
    },
    {
      term: "Linya",
      meaning: "Line",
      pronunciation: "LIN-ya",
      usage: "From this lesson's word list: basic shapes.",
    },
    {
      term: "Punto",
      meaning: "Point",
      pronunciation: "PUN-to",
      usage: "From this lesson's word list: basic shapes.",
    },
    {
      term: "Butang",
      meaning: "Object / Thing",
      pronunciation: "BU-tang",
      usage: "A common objects and describing word.",
    },
    {
      term: "Bola",
      meaning: "Ball",
      pronunciation: "BO-la",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Lingin an bola.",
          translation: "The ball is round.",
        },
      ],
    },
    {
      term: "Libro",
      meaning: "Book",
      pronunciation: "LIB-ro",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Gutiay an libro.",
          translation: "The book is small.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/libro.aac"),
    },
    {
      term: "Bag",
      meaning: "Bag",
      pronunciation: "BAG",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "A",
          text: "Itom an akon bag.",
          translation: "My bag is black.",
        },
        {
          speaker: "B",
          text: "Dako ba an imo bag?",
          translation: "Is your bag big?",
        },
      ],
    },
    {
      term: "Baro",
      meaning: "Shirt",
      pronunciation: "BA-ro",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Puti an akon baro.",
          translation: "My shirt is white.",
        },
      ],
    },
    {
      term: "Bulak",
      meaning: "Flower",
      pronunciation: "BU-lak",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Dilaw an bulak.",
          translation: "The flower is yellow.",
        },
      ],
    },
    {
      term: "Lamisa",
      meaning: "Table",
      pronunciation: "la-MI-sa",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Dako an lamisa.",
          translation: "The table is big.",
        },
      ],
    },
    {
      term: "Silya",
      meaning: "Chair",
      pronunciation: "SIL-ya",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Puti an silya.",
          translation: "The chair is white.",
        },
      ],
    },
    {
      term: "Dako",
      meaning: "Big",
      pronunciation: "DA-ko",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "A",
          text: "Dako ba an imo bag?",
          translation: "Is your bag big?",
        },
        {
          speaker: "B",
          text: "Diri, gutiay la.",
          translation: "No, it is small.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Dako.aac"),
    },
    {
      term: "Gutiay",
      meaning: "Small",
      pronunciation: "gu-TI-ay",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "A",
          text: "Diri, gutiay la.",
          translation: "No, it is small.",
        },
        {
          speaker: "B",
          text: "Maupay!",
          translation: "Nice!",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Gutiay.aac"),
    },
    {
      term: "Bag-o",
      meaning: "New",
      pronunciation: "ba-GO",
      usage: "A common objects and describing word.",
      audioUrl: require("../../assets/audio/waray/bag-o.aac"),
    },
    {
      term: "Daan",
      meaning: "Old",
      pronunciation: "da-AN",
      usage: "A common objects and describing word.",
    },
  ],
  greetings: [
    {
      term: "Butang",
      meaning: "Object / Thing",
      pronunciation: "BU-tang",
      usage: "A common objects and describing word.",
    },
    {
      term: "Bola",
      meaning: "Ball",
      pronunciation: "BO-la",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Lingin an bola.",
          translation: "The ball is round.",
        },
      ],
    },
    {
      term: "Libro",
      meaning: "Book",
      pronunciation: "LIB-ro",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Gutiay an libro.",
          translation: "The book is small.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/libro.aac"),
    },
    {
      term: "Bag",
      meaning: "Bag",
      pronunciation: "BAG",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "A",
          text: "Itom an akon bag.",
          translation: "My bag is black.",
        },
        {
          speaker: "B",
          text: "Dako ba an imo bag?",
          translation: "Is your bag big?",
        },
      ],
    },
    {
      term: "Baro",
      meaning: "Shirt",
      pronunciation: "BA-ro",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Puti an akon baro.",
          translation: "My shirt is white.",
        },
      ],
    },
    {
      term: "Bulak",
      meaning: "Flower",
      pronunciation: "BU-lak",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Dilaw an bulak.",
          translation: "The flower is yellow.",
        },
      ],
    },
    {
      term: "Lamisa",
      meaning: "Table",
      pronunciation: "la-MI-sa",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Dako an lamisa.",
          translation: "The table is big.",
        },
      ],
    },
    {
      term: "Silya",
      meaning: "Chair",
      pronunciation: "SIL-ya",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "",
          text: "Puti an silya.",
          translation: "The chair is white.",
        },
      ],
    },
    {
      term: "Dako",
      meaning: "Big",
      pronunciation: "DA-ko",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "A",
          text: "Dako ba an imo bag?",
          translation: "Is your bag big?",
        },
        {
          speaker: "B",
          text: "Diri, gutiay la.",
          translation: "No, it is small.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Dako.aac"),
    },
    {
      term: "Gutiay",
      meaning: "Small",
      pronunciation: "gu-TI-ay",
      usage: "A common objects and describing word.",
      example: [
        {
          speaker: "A",
          text: "Diri, gutiay la.",
          translation: "No, it is small.",
        },
        {
          speaker: "B",
          text: "Maupay!",
          translation: "Nice!",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L07 Gutiay.aac"),
    },
    {
      term: "Bag-o",
      meaning: "New",
      pronunciation: "ba-GO",
      usage: "A common objects and describing word.",
      audioUrl: require("../../assets/audio/waray/bag-o.aac"),
    },
    {
      term: "Daan",
      meaning: "Old",
      pronunciation: "da-AN",
      usage: "A common objects and describing word.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Naming a Color or Shape",
      pattern: "Color or shape + ini.",
      examples: [
        "Pula ini.",
        "Sirkulo ini.",
        "Kuwadrado ini.",
      ],
    },
    {
      label: "Pattern 2: Asking About a Color or Shape",
      pattern: "Ano nga + kolor / porma + ini?",
      examples: [
        "Ano nga kolor ini?",
        "Ano nga porma ini?",
      ],
    },
    {
      label: "Pattern 3: Describing an Object",
      pattern: "Gutiay an + Object.",
      examples: [
        "Gutiay an libro.",
        "Gutiay an bag.",
      ],
    },
  ],
  sentences: [
    {
      text: "Ano nga kolor ini?",
      meaning: "What color is this?",
      pronunciation: "A-no nga ko-LOR I-ni?",
    },
    {
      text: "Pula ini.",
      meaning: "This is red.",
      pronunciation: "PU-la I-ni",
    },
    {
      text: "Asul an langit.",
      meaning: "The sky is blue.",
      pronunciation: "A-sul an LA-ngit",
    },
    {
      text: "Berde an banwa.",
      meaning: "The grass is green.",
      pronunciation: "BER-de an BAN-wa",
    },
    {
      text: "Dilaw an bulak.",
      meaning: "The flower is yellow.",
      pronunciation: "di-LAW an BU-lak",
    },
    {
      text: "Ano nga porma ini?",
      meaning: "What shape is this?",
      pronunciation: "A-no nga POR-ma I-ni?",
    },
    {
      text: "Sirkulo ini.",
      meaning: "This is a circle.",
      pronunciation: "sir-KU-lo I-ni",
    },
    {
      text: "Kuwadrado ini.",
      meaning: "This is a square.",
      pronunciation: "kwa-dra-DO I-ni",
    },
    {
      text: "Lingin an bola.",
      meaning: "The ball is round.",
      pronunciation: "LI-ngin an BO-la",
    },
    {
      text: "Itom an bag.",
      meaning: "The bag is black.",
      pronunciation: "I-tom an BAG",
    },
    {
      text: "Puti an akon baro.",
      meaning: "My shirt is white.",
      pronunciation: "PU-ti an A-kon BA-ro",
    },
    {
      text: "Gutiay an libro.",
      meaning: "The book is small.",
      pronunciation: "gu-TI-ay an LIB-ro",
    },
    {
      text: "Puti an papel.",
      meaning: "The paper is white.",
    },
    {
      text: "Berde an dahon.",
      meaning: "The leaf is green.",
    },
    {
      text: "Trayanggulo ini.",
      meaning: "This is a triangle.",
    },
    {
      text: "Pula an bola.",
      meaning: "The ball is red.",
    },
    {
      text: "Asul an libro.",
      meaning: "The book is blue.",
    },
    {
      text: "Puti an silya.",
      meaning: "The chair is white.",
    },
    {
      text: "Dako an lamisa.",
      meaning: "The table is big.",
    },
    {
      text: "Gutiay an bag.",
      meaning: "The bag is small.",
    },
    {
      text: "Mga libro",
      meaning: "Books",
    },
    {
      text: "Mga bola",
      meaning: "Balls",
    },
    {
      text: "Mga bulak",
      meaning: "Flowers",
    },
    {
      text: "Mga silya",
      meaning: "Chairs",
    },
    {
      text: "Pula an mga bola.",
      meaning: "The balls are red.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Asking About Colors",
      lines: [
        {
          speaker: "Ana",
          text: "Ano nga kolor ini?",
          translation: "What color is this?",
        },
        {
          speaker: "Ben",
          text: "Pula ini.",
          translation: "This is red.",
        },
        {
          speaker: "Ana",
          text: "Ngan ini?",
          translation: "And this one?",
        },
        {
          speaker: "Ben",
          text: "Asul ini.",
          translation: "This is blue.",
        },
        {
          speaker: "Ana",
          text: "Salamat!",
          translation: "Thank you!",
          audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
        },
      ],
      situation: "Ana and Ben: Asking About Colors.",
    },
    {
      title: "Conversation 2: Identifying Shapes",
      lines: [
        {
          speaker: "Mia",
          text: "Ano nga porma ini?",
          translation: "What shape is this?",
        },
        {
          speaker: "Carlo",
          text: "Sirkulo ini.",
          translation: "This is a circle.",
        },
        {
          speaker: "Mia",
          text: "Ngan ini nga usa?",
          translation: "And this one?",
        },
        {
          speaker: "Carlo",
          text: "Trayanggulo ini.",
          translation: "This is a triangle.",
        },
        {
          speaker: "Mia",
          text: "Nasasabtan ko na.",
          translation: "I understand now.",
        },
      ],
      situation: "Mia and Carlo: Identifying Shapes.",
    },
    {
      title: "Conversation 3: Describing Objects",
      lines: [
        {
          speaker: "Liza",
          text: "Ano an kolor han imo bag?",
          translation: "What is the color of your bag?",
        },
        {
          speaker: "Mark",
          text: "Itom an akon bag.",
          translation: "My bag is black.",
        },
        {
          speaker: "Liza",
          text: "Dako ba an imo bag?",
          translation: "Is your bag big?",
        },
        {
          speaker: "Mark",
          text: "Diri, gutiay la.",
          translation: "No, it is small.",
        },
        {
          speaker: "Liza",
          text: "Maupay!",
          translation: "Nice!",
          audioUrl: require("../../assets/audio/waray/L10 Maupay.aac"),
        },
      ],
      situation: "Liza and Mark: Describing Objects.",
    },
  ],
  languageNotes: [
    {
      title: "A. Identifying Colors",
      body: [
        "Colors are used to describe the appearance of objects, clothing, food, and things around us.",
      ],
      examples: [
        {
          text: "Pula",
          meaning: "Red",
          audioUrl: require("../../assets/audio/waray/L07 Pula.aac"),
        },
        {
          text: "Asul",
          meaning: "Blue",
          audioUrl: require("../../assets/audio/waray/L07 Asul.aac"),
        },
        {
          text: "Dilaw",
          meaning: "Yellow",
        },
        {
          text: "Berde",
          meaning: "Green",
        },
        {
          text: "Itom",
          meaning: "Black",
          audioUrl: require("../../assets/audio/waray/L07 Itom.aac"),
        },
        {
          text: "Puti",
          meaning: "White",
        },
      ],
    },
    {
      title: "A. Identifying Colors",
      body: [
        "To ask about an object's color, use:",
      ],
      examples: [
        {
          text: "Ano nga kolor ini?",
          meaning: "What color is this?",
        },
      ],
    },
    {
      title: "A. Identifying Colors",
      body: [
        "You can answer by naming the color:",
      ],
      examples: [
        {
          text: "Pula ini.",
          meaning: "This is red.",
        },
      ],
    },
    {
      title: "A. Identifying Colors",
      body: [
        "Other examples:",
      ],
      examples: [
        {
          text: "Itom an bag.",
          meaning: "The bag is black.",
        },
        {
          text: "Puti an papel.",
          meaning: "The paper is white.",
        },
        {
          text: "Berde an dahon.",
          meaning: "The leaf is green.",
        },
      ],
    },
    {
      title: "B. Identifying Shapes",
      body: [
        "Shapes help us describe the form or outline of objects.",
      ],
      examples: [
        {
          text: "Sirkulo",
          meaning: "Circle",
        },
        {
          text: "Kuwadrado",
          meaning: "Square",
          audioUrl: require("../../assets/audio/waray/L07 Kwadrado.aac"),
        },
        {
          text: "Rektanggulo",
          meaning: "Rectangle",
        },
        {
          text: "Trayanggulo",
          meaning: "Triangle",
        },
        {
          text: "Ovalo",
          meaning: "Oval",
        },
      ],
    },
    {
      title: "B. Identifying Shapes",
      body: [
        "To ask about the shape of an object, use:",
      ],
      examples: [
        {
          text: "Ano nga porma ini?",
          meaning: "What shape is this?",
        },
        {
          text: "Sirkulo ini.",
          meaning: "This is a circle.",
        },
        {
          text: "Trayanggulo ini.",
          meaning: "This is a triangle.",
        },
        {
          text: "Kuwadrado ini.",
          meaning: "This is a square.",
        },
      ],
    },
    {
      title: "C. Describing Objects",
      body: [
        "You can combine colors and object names to describe things around you.",
      ],
      examples: [
        {
          text: "Pula an bola.",
          meaning: "The ball is red.",
        },
        {
          text: "Asul an libro.",
          meaning: "The book is blue.",
        },
        {
          text: "Puti an silya.",
          meaning: "The chair is white.",
        },
        {
          text: "Dako an lamisa.",
          meaning: "The table is big.",
        },
        {
          text: "Gutiay an bag.",
          meaning: "The bag is small.",
        },
      ],
    },
    {
      title: "D. Describing More Than One Object",
      body: [
        "You can use mga before a noun to indicate that you are talking about more than one item.",
      ],
      examples: [
        {
          text: "Mga libro",
          meaning: "Books",
        },
        {
          text: "Mga bola",
          meaning: "Balls",
        },
        {
          text: "Mga bulak",
          meaning: "Flowers",
        },
        {
          text: "Mga silya",
          meaning: "Chairs",
        },
      ],
    },
    {
      title: "D. Describing More Than One Object",
      body: [
        "Example sentence:",
      ],
      examples: [
        {
          text: "Pula an mga bola.",
          meaning: "The balls are red.",
        },
      ],
    },
    {
      title: "A. Colors",
      body: [
        "Note: Some color names are shared with Filipino or Spanish-derived vocabulary. Local speakers may use alternative terms or pronunciations.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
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
