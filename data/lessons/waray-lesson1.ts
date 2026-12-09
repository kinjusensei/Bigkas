import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 1 — imported from "Lesson Plan.pdf", pages 632–649.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: usage, example, pronunciation, pattern, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, badge description, completion requirement.
// Easy mode: the activities (matching, multiple choice, fill in the blanks,
// arrange the words, speaking, assessment) are from the Waray speaker
// questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf), copied
// exactly; each is marked "// From speaker questionnaire, item #N". The
// inferred drafts they replaced are in docs/easy-mode-removed/waray-lesson1.md.

export const warayLesson1: StructuredLesson = {
  lessonId: "waray_1",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 1,
  title: "Basic Greetings and Self-Introduction",
  level: "Beginner",
  unit: "Unit 1 – Fundamentals",
  estimatedDuration: "25–30 minutes",
  prerequisite: "None",
  languageVariety: "Western Samar Waray",
  intro: [
    "Lesson Description:",
    "In this lesson, learners will become familiar with basic Waray greetings and expressions used when meeting and interacting with other people. They will learn how to greet someone, ask how they are, introduce themselves, and ask for another person's name and place of origin.",
    "These expressions are useful in everyday situations, especially when meeting new people, talking with friends, or introducing oneself to members of a community where Waray is spoken.",
    "A. Why Learn Greetings and Self-Introduction?",
    "Greetings are among the first expressions people learn when studying a new language. They allow individuals to begin conversations, show politeness, and establish connections with others.",
    "In Waray-speaking communities, greetings and introductions are commonly used when meeting someone for the first time, visiting another person's home, or starting a conversation with friends and acquaintances.",
    "Learning these expressions will help you become more comfortable communicating with Waray speakers.",
    "B. What You Will Learn",
    "In this lesson, you will learn how to say:",
    "• Good morning.",
    "• Good afternoon.",
    "• Good evening.",
    "• How are you?",
    "• I am fine.",
    "• What is your name?",
    "• My name is...",
    "• Where are you from?",
    "• I am from...",
    "By the end of the lesson, you should be able to introduce yourself and exchange basic greetings in Waray.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize and understand common Waray greetings.",
    "Use appropriate greetings depending on the time of day.",
    "Ask and respond to simple questions about someone's well-being.",
    "Introduce themselves using basic Waray expressions.",
    "Ask another person's name and place of origin.",
    "Participate in a short introductory conversation in Waray.",
    "Recognize and practice the pronunciation of basic Waray words and phrases.",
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
        prompt: "What does \"Ano an imo ngaran?\" mean?",
        options: [
          { key: "A", text: "Where are you from?" },
          { key: "B", text: "How old are you?" },
          { key: "C", text: "What is your name?" },
          { key: "D", text: "How are you?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire, item #10.
      {
        id: 2,
        prompt: "Which sentence correctly introduces someone named Pedro?",
        options: [
          { key: "A", text: "Taga Pedro ako." },
          { key: "B", text: "An akon ngaran hi Pedro." },
          { key: "C", text: "Kumusta hi Pedro?" },
          { key: "D", text: "Maupay nga Pedro." },
        ],
        answerKey: "B",
      },
    ],
  },
  extraActivities: [
    {
      title: "Self-Introduction Practice",
      kind: "other",
      instructions: "Complete the following introduction using your own information. Practice reading your answers aloud.",
      items: [
        "Greeting: __________________________",
        "Name: __________________________",
        "Place of origin: __________________________",
        "Response to \"Kumusta ka?\": __________________________",
        "Expression of gratitude: __________________________",
      ],
      note: "Example:\nMaupay nga aga!\nAn akon ngaran hi Maria.\nTaga Samar ako.\nMaupay man ako.\nSalamat!",
    },
  ],
  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (docs/waray/Waray Questionnaire.pdf), item #1: the pairs
  // follow its answer key's letters; its unused Column B options are the
  // distractors. The items replaced are in docs/easy-mode-removed/waray-lesson1.md.
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each Waray expression with its English meaning.",
    pairs: [
      { id: "1", term: "Maupay nga kulop", answer: "Good afternoon" },
      { id: "2", term: "Salamat", answer: "Thank you", audioUrl: require("../../assets/audio/waray/L01 Salamat.aac") },
      { id: "3", term: "Kumusta ka?", answer: "How are you?" },
      { id: "4", term: "Maupay nga gab-i", answer: "Good evening" },
      { id: "5", term: "Makadi na ako", answer: "Goodbye", audioUrl: require("../../assets/audio/waray/L01 Makadi na ako.aac") },
    ],
    distractors: ["Good morning","You're welcome","I am fine","Where are you from?"],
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
        prompt: "What does \"Maupay man\" mean?",
        options: [
          { key: "A", text: "I am fine." },
          { key: "B", text: "Thank you." },
          { key: "C", text: "Good evening." },
          { key: "D", text: "You're welcome." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire, item #3.
      {
        id: 2,
        prompt: "What does \"Diri\" mean?",
        options: [
          { key: "A", text: "Yes" },
          { key: "B", text: "No" },
          { key: "C", text: "I" },
          { key: "D", text: "You" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #4.
      {
        id: 3,
        prompt: "What does \"Taga diin ka?\" mean?",
        options: [
          { key: "A", text: "What is your name?" },
          { key: "B", text: "How are you?" },
          { key: "C", text: "Where are you from?" },
          { key: "D", text: "How old are you?" },
        ],
        answerKey: "C",
      },
    ],
  },
  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own choices from the questionnaire.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete the sentence using the correct word from the choices.",
    items: [
      // From speaker questionnaire, item #5.
      {
        id: "1",
        sentence: "An akon __________ hi Maria.",
        answer: "ngaran",
        wordBank: ["ngaran","edad","imo","taga","salamat","diin"],
      },
      // From speaker questionnaire, item #6.
      {
        id: "2",
        sentence: "Taga __________ ako.",
        answer: "Samar",
        wordBank: ["Samar","ngaran","maupay","akon","salamat","gab-i"],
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
        words: ["an","akon","ngaran","hi","Maria"],
        answer: ["an","akon","ngaran","hi","Maria"],
        display: "An akon ngaran hi Maria.",
        meaning: "My name is Maria.",
        distractors: ["imo"],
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
    badge: {"name":"Maupay nga Pakigkilala Badge","description":"Awarded after successfully completing Lesson 1."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "To complete Lesson 1, learners should:",
    "Review the vocabulary list.",
    "Complete the useful phrases practice.",
    "Read and understand the guided conversations.",
    "Finish all required practice activities.",
    "Achieve at least 70% in the lesson assessment.",
    "In this lesson, you learned basic Waray greetings and expressions used when meeting other people.",
    "You learned how to:",
    "Greet someone in the morning, afternoon, and evening.",
    "Ask and answer \"How are you?\"",
    "Introduce yourself.",
    "Ask for someone's name.",
    "Ask where someone is from.",
    "Express gratitude and respond politely.",
    "They should also be able to recognize common introductory phrases and understand their meanings when used in everyday conversations.",
  ],
  // Speaking (Easy mode: 1 phrase, the speaker questionnaire's item #8).
  // The phrases replaced are in docs/easy-mode-removed/waray-lesson1.md.
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_1",
    phrases: [
      // From speaker questionnaire, item #8.
      {
        id: "1",
        text: "Maupay nga aga!",
        meaning: "Good morning!",
        audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Meeting Someone in the Morning.",
    lead: "You can begin by saying:",
    line: "Maupay nga aga!",
    translation: "Good morning!",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Maupay nga aga",
      meaning: "Good morning",
      pronunciation: "ma-u-pay nga a-ga",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga aga!",
          translation: "Good morning!",
        },
        {
          speaker: "B",
          text: "Maupay nga aga!",
          translation: "Good morning!",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
    },
    {
      term: "Maupay nga kulop",
      meaning: "Good afternoon",
      pronunciation: "ma-u-pay nga ku-lop",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L1 Maupay nga kulop.aac"),
    },
    {
      term: "Maupay nga gab-i",
      meaning: "Good evening",
      pronunciation: "ma-u-pay nga gab-i",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L01 Maupay nga gab-i.aac"),
    },
    {
      term: "Kumusta",
      meaning: "Hello",
      pronunciation: "ku-mus-ta",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga aga!",
          translation: "Good morning!",
        },
        {
          speaker: "B",
          text: "Kumusta ka?",
          translation: "How are you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/kumusta.aac"),
    },
    {
      term: "Kumusta ka?",
      meaning: "How are you?",
      pronunciation: "ku-mus-ta ka",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Kumusta ka?",
          translation: "How are you?",
        },
        {
          speaker: "B",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Kumusta ka.aac"),
    },
    {
      term: "Maupay man.",
      meaning: "I am fine.",
      pronunciation: "ma-u-pay man",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
        {
          speaker: "B",
          text: "Maupay man liwat.",
          translation: "I'm fine too.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Maupay man.aac"),
    },
    {
      term: "Salamat.",
      meaning: "Thank you.",
      pronunciation: "sa-la-mat",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Kumusta ka?",
          translation: "How are you?",
        },
        {
          speaker: "B",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Salamat.aac"),
    },
    {
      term: "Damo nga salamat.",
      meaning: "Thank you very much.",
      pronunciation: "da-mo nga sa-la-mat",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
    },
    {
      term: "Waray sapayan.",
      meaning: "You're welcome.",
      pronunciation: "wa-ray sa-pa-yan",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
    },
    {
      term: "Oo",
      meaning: "Yes",
      pronunciation: "o-o",
      usage: "A common responses and expression.",
      example: [
        {
          speaker: "",
          text: "Oo, maupay man.",
          translation: "Yes, I am fine.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/oo.aac"),
    },
    {
      term: "Diri",
      meaning: "No",
      pronunciation: "di-ri",
      usage: "A common responses and expression.",
      example: [
        {
          speaker: "",
          text: "Diri, diri ako okay.",
          translation: "No, I am not okay.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Diri.aac"),
    },
    {
      term: "Alayon",
      meaning: "Please",
      pronunciation: "a-la-yon",
      usage: "A common responses and expression.",
      audioUrl: require("../../assets/audio/waray/alayon.aac"),
    },
    {
      term: "Pasayloa ako.",
      meaning: "I'm sorry.",
      pronunciation: "pa-say-lo-a a-ko",
      usage: "A common responses and expression.",
      audioUrl: require("../../assets/audio/waray/L02 Pasayloa ako.aac"),
    },
    {
      term: "Pasaylo.",
      meaning: "Excuse me.",
      pronunciation: "pa-say-lo",
      usage: "A common responses and expression.",
    },
    {
      term: "Okay la.",
      meaning: "That's okay.",
      pronunciation: "o-key la",
      usage: "A common responses and expression.",
    },
    {
      term: "Babay.",
      meaning: "Goodbye.",
      pronunciation: "ba-bay",
      usage: "A common responses and expression.",
    },
    {
      term: "Kitaay kita utro.",
      meaning: "See you again.",
      pronunciation: "ki-ta-ay ki-ta ut-ro",
      usage: "A common responses and expression.",
    },
    {
      term: "Ako",
      meaning: "I / Me",
      pronunciation: "A-ko",
      usage: "Refers to the speaker",
      example: [
        {
          speaker: "A",
          text: "An akon ngaran hi Juan.",
          translation: "My name is Juan.",
        },
        {
          speaker: "B",
          text: "Nalilipay ako nga makilala ka.",
          translation: "I am happy to meet you.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/ako.aac"),
    },
    {
      term: "Ikaw / Ka",
      meaning: "You (singular)",
      pronunciation: "I-kaw / Ka",
      usage: "Refers to one person being addressed",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/ikaw.aac"),
    },
    {
      term: "Hiya",
      meaning: "He / She",
      pronunciation: "HEE-yah",
      usage: "Refers to another person",
      audioUrl: require("../../assets/audio/waray/hiya.aac"),
    },
    {
      term: "Kami",
      meaning: "We (excluding the listener)",
      pronunciation: "Ka-mi",
      usage: "Refers to the speaker and others, but not the listener",
      audioUrl: require("../../assets/audio/waray/kami.aac"),
    },
    {
      term: "Kita",
      meaning: "We (including the listener)",
      pronunciation: "ki-ta",
      usage: "Includes both the speaker and listener",
      audioUrl: require("../../assets/audio/waray/kita.aac"),
    },
    {
      term: "Kamo",
      meaning: "You (plural)",
      pronunciation: "Ka-mo",
      usage: "Refers to two or more people",
      audioUrl: require("../../assets/audio/waray/kamo.aac"),
    },
    {
      term: "Hira",
      meaning: "They",
      pronunciation: "Hi-ra",
      usage: "Refers to other people",
      audioUrl: require("../../assets/audio/waray/hira.aac"),
    },
    {
      term: "Kami",
      meaning: "We, but not you.",
      pronunciation: "Ka-mi",
      usage: "From this lesson's word list: personal pronouns.",
      audioUrl: require("../../assets/audio/waray/kami.aac"),
    },
    {
      term: "Kita",
      meaning: "We, including you.",
      pronunciation: "ki-ta",
      usage: "From this lesson's word list: personal pronouns.",
      audioUrl: require("../../assets/audio/waray/kita.aac"),
    },
    {
      term: "Ngaran",
      meaning: "Name",
      pronunciation: "nga-ran",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Juan.",
          translation: "My name is Juan.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Ngaran.aac"),
    },
    {
      term: "Taga",
      meaning: "From",
      pronunciation: "ta-ga",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Maupay man.",
          translation: "I'm fine.",
        },
        {
          speaker: "B",
          text: "Taga diin ka?",
          translation: "Where are you from?",
        },
      ],
    },
    {
      term: "Diin",
      meaning: "Where",
      pronunciation: "di-in",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Taga diin ka?",
          translation: "Where are you from?",
        },
        {
          speaker: "B",
          text: "Taga Samar ako. Ikaw?",
          translation: "I am from Samar. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Diin.aac"),
    },
    {
      term: "Ano",
      meaning: "What",
      pronunciation: "a-no",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Ano.aac"),
    },
    {
      term: "Akon",
      meaning: "My",
      pronunciation: "a-kon",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/akon.aac"),
    },
    {
      term: "Imo",
      meaning: "Your",
      pronunciation: "i-mo",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/imo.aac"),
    },
    {
      term: "Yana",
      meaning: "Today",
      pronunciation: "ya-na",
      usage: "Used in self-introduction.",
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Edad",
      meaning: "Age",
      pronunciation: "e-dad",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/edad.aac"),
    },
    {
      term: "Anyos",
      meaning: "Year / Years",
      pronunciation: "an-yos",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "",
          text: "Disiotso anyos ako.",
          translation: "I am eighteen years old.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/anyos.aac"),
    },
  ],
  greetings: [
    {
      term: "Maupay nga aga",
      meaning: "Good morning",
      pronunciation: "ma-u-pay nga a-ga",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga aga!",
          translation: "Good morning!",
        },
        {
          speaker: "B",
          text: "Maupay nga aga!",
          translation: "Good morning!",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
    },
    {
      term: "Maupay nga kulop",
      meaning: "Good afternoon",
      pronunciation: "ma-u-pay nga ku-lop",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L1 Maupay nga kulop.aac"),
    },
    {
      term: "Maupay nga gab-i",
      meaning: "Good evening",
      pronunciation: "ma-u-pay nga gab-i",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L01 Maupay nga gab-i.aac"),
    },
    {
      term: "Kumusta",
      meaning: "Hello",
      pronunciation: "ku-mus-ta",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga aga!",
          translation: "Good morning!",
        },
        {
          speaker: "B",
          text: "Kumusta ka?",
          translation: "How are you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/kumusta.aac"),
    },
    {
      term: "Kumusta ka?",
      meaning: "How are you?",
      pronunciation: "ku-mus-ta ka",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Kumusta ka?",
          translation: "How are you?",
        },
        {
          speaker: "B",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Kumusta ka.aac"),
    },
    {
      term: "Maupay man.",
      meaning: "I am fine.",
      pronunciation: "ma-u-pay man",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
        {
          speaker: "B",
          text: "Maupay man liwat.",
          translation: "I'm fine too.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Maupay man.aac"),
    },
    {
      term: "Salamat.",
      meaning: "Thank you.",
      pronunciation: "sa-la-mat",
      usage: "A common greeting.",
      example: [
        {
          speaker: "A",
          text: "Kumusta ka?",
          translation: "How are you?",
        },
        {
          speaker: "B",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Salamat.aac"),
    },
    {
      term: "Damo nga salamat.",
      meaning: "Thank you very much.",
      pronunciation: "da-mo nga sa-la-mat",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
    },
    {
      term: "Waray sapayan.",
      meaning: "You're welcome.",
      pronunciation: "wa-ray sa-pa-yan",
      usage: "A common greeting.",
      audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
    },
    {
      term: "Oo",
      meaning: "Yes",
      pronunciation: "o-o",
      usage: "A common responses and expression.",
      example: [
        {
          speaker: "",
          text: "Oo, maupay man.",
          translation: "Yes, I am fine.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/oo.aac"),
    },
    {
      term: "Diri",
      meaning: "No",
      pronunciation: "di-ri",
      usage: "A common responses and expression.",
      example: [
        {
          speaker: "",
          text: "Diri, diri ako okay.",
          translation: "No, I am not okay.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Diri.aac"),
    },
    {
      term: "Alayon",
      meaning: "Please",
      pronunciation: "a-la-yon",
      usage: "A common responses and expression.",
      audioUrl: require("../../assets/audio/waray/alayon.aac"),
    },
    {
      term: "Pasayloa ako.",
      meaning: "I'm sorry.",
      pronunciation: "pa-say-lo-a a-ko",
      usage: "A common responses and expression.",
      audioUrl: require("../../assets/audio/waray/L02 Pasayloa ako.aac"),
    },
    {
      term: "Pasaylo.",
      meaning: "Excuse me.",
      pronunciation: "pa-say-lo",
      usage: "A common responses and expression.",
    },
    {
      term: "Okay la.",
      meaning: "That's okay.",
      pronunciation: "o-key la",
      usage: "A common responses and expression.",
    },
    {
      term: "Babay.",
      meaning: "Goodbye.",
      pronunciation: "ba-bay",
      usage: "A common responses and expression.",
    },
    {
      term: "Kitaay kita utro.",
      meaning: "See you again.",
      pronunciation: "ki-ta-ay ki-ta ut-ro",
      usage: "A common responses and expression.",
    },
    {
      term: "Ngaran",
      meaning: "Name",
      pronunciation: "nga-ran",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Juan.",
          translation: "My name is Juan.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Ngaran.aac"),
    },
    {
      term: "Taga",
      meaning: "From",
      pronunciation: "ta-ga",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Maupay man.",
          translation: "I'm fine.",
        },
        {
          speaker: "B",
          text: "Taga diin ka?",
          translation: "Where are you from?",
        },
      ],
    },
    {
      term: "Diin",
      meaning: "Where",
      pronunciation: "di-in",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Taga diin ka?",
          translation: "Where are you from?",
        },
        {
          speaker: "B",
          text: "Taga Samar ako. Ikaw?",
          translation: "I am from Samar. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Diin.aac"),
    },
    {
      term: "Ano",
      meaning: "What",
      pronunciation: "a-no",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Ano.aac"),
    },
    {
      term: "Akon",
      meaning: "My",
      pronunciation: "a-kon",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/akon.aac"),
    },
    {
      term: "Imo",
      meaning: "Your",
      pronunciation: "i-mo",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "A",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "B",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/imo.aac"),
    },
    {
      term: "Yana",
      meaning: "Today",
      pronunciation: "ya-na",
      usage: "Used in self-introduction.",
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Edad",
      meaning: "Age",
      pronunciation: "e-dad",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "",
          text: "Pira na an imo edad?",
          translation: "How old are you?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/edad.aac"),
    },
    {
      term: "Anyos",
      meaning: "Year / Years",
      pronunciation: "an-yos",
      usage: "Used in self-introduction.",
      example: [
        {
          speaker: "",
          text: "Disiotso anyos ako.",
          translation: "I am eighteen years old.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/anyos.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Introducing Your Name",
      pattern: "An akon ngaran hi + Name.",
      examples: [
        "An akon ngaran hi Ana.",
        "An akon ngaran hi Juan.",
      ],
    },
    {
      label: "Pattern 2: Saying Where You Are From",
      pattern: "Taga + Place + ako.",
      examples: [
        "Taga Samar ako.",
        "Taga Tacloban ako.",
        "Taga Catbalogan ako.",
      ],
    },
    {
      label: "Pattern 3: Greeting by Time of Day",
      pattern: "Maupay nga + Time of day!",
      examples: [
        "Maupay nga aga!",
        "Maupay nga kulop!",
        "Maupay nga gab-i!",
      ],
    },
  ],
  sentences: [
    {
      text: "Ako hi...",
      meaning: "I am...",
    },
    {
      text: "An akon ngaran hi Ana.",
      meaning: "My name is Ana.",
      audioUrl: require("../../assets/audio/Lesson Waray/an akon ngaran hi ana.aac"),
    },
    {
      text: "Taga Samar ako.",
      meaning: "I am from Samar. / I am from Western Samar.",
      audioUrl: require("../../assets/audio/waray/L01 Taga Samar ako.aac"),
    },
    {
      text: "Taga Pilipinas ako.",
      meaning: "I am from the Philippines.",
    },
    {
      text: "Nalilipay ako nga makilala ka.",
      meaning: "I am happy to meet you.",
      audioUrl: require("../../assets/audio/Lesson Waray/nalilipay ako nga makilala ka.aac"),
    },
    {
      text: "Ano an imo ngaran?",
      meaning: "What is your name?",
      audioUrl: require("../../assets/audio/waray/L01 Ano an imo ngaram.aac"),
    },
    {
      text: "Kumusta ka?",
      meaning: "How are you?",
      audioUrl: require("../../assets/audio/waray/L01 Kumusta ka.aac"),
    },
    {
      text: "Taga diin ka?",
      meaning: "Where are you from?",
      audioUrl: require("../../assets/audio/waray/L01 Taga diin ka.aac"),
    },
    {
      text: "Pira na an imo edad?",
      meaning: "How old are you?",
      audioUrl: require("../../assets/audio/Lesson Waray/pera na an imo edad.aac"),
    },
    {
      text: "Okay ka la?",
      meaning: "Are you okay?",
    },
    {
      text: "An akon ngaran hi Juan.",
      meaning: "My name is Juan.",
    },
    {
      text: "Maupay man.",
      meaning: "I am fine.",
      audioUrl: require("../../assets/audio/waray/L01 Maupay man.aac"),
    },
    {
      text: "Disiotso anyos ako.",
      meaning: "I am eighteen years old.",
      audioUrl: require("../../assets/audio/Lesson Waray/disiotso anyos ako.aac"),
    },
    {
      text: "Oo, maupay man.",
      meaning: "Yes, I am fine.",
    },
    {
      text: "Diri, diri ako okay.",
      meaning: "No, I am not okay.",
    },
    {
      text: "Taga Tacloban ako.",
      meaning: "I am from Tacloban.",
    },
    {
      text: "Taga Catbalogan ako.",
      meaning: "I am from Catbalogan.",
    },
    {
      text: "Taga Calbayog ako.",
      meaning: "I am from Calbayog.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Meeting Someone in the Morning",
      lines: [
        {
          speaker: "Ana",
          text: "Maupay nga aga!",
          translation: "Good morning!",
          audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
        },
        {
          speaker: "Maria",
          text: "Maupay nga aga!",
          translation: "Good morning!",
          audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
        },
        {
          speaker: "Ana",
          text: "Kumusta ka?",
          translation: "How are you?",
          audioUrl: require("../../assets/audio/waray/L01 Kumusta ka.aac"),
        },
        {
          speaker: "Maria",
          text: "Maupay man. Salamat. Ikaw?",
          translation: "I'm fine. Thank you. And you?",
        },
        {
          speaker: "Ana",
          text: "Maupay man liwat.",
          translation: "I'm fine too.",
        },
      ],
      situation: "Greeting someone in the morning. Asking how someone is doing. Responding politely.",
    },
    {
      title: "Conversation 2: Introducing Yourself",
      lines: [
        {
          speaker: "Juan",
          text: "Hello! Ano an imo ngaran?",
          translation: "Hello! What is your name?",
        },
        {
          speaker: "Pedro",
          text: "An akon ngaran hi Pedro. Ikaw?",
          translation: "My name is Pedro. And you?",
        },
        {
          speaker: "Juan",
          text: "An akon ngaran hi Juan.",
          translation: "My name is Juan.",
        },
        {
          speaker: "Pedro",
          text: "Nalilipay ako nga makilala ka.",
          translation: "I am happy to meet you.",
          audioUrl: require("../../assets/audio/Lesson Waray/nalilipay ako nga makilala ka.aac"),
        },
        {
          speaker: "Juan",
          text: "Nalilipay liwat ako nga makilala ka.",
          translation: "I am happy to meet you too.",
        },
      ],
      situation: "Asking for someone's name. Introducing yourself. Expressing happiness about meeting someone.",
    },
    {
      title: "Conversation 3: Asking Where Someone Is From",
      lines: [
        {
          speaker: "Maria",
          text: "Kumusta ka?",
          translation: "How are you?",
          audioUrl: require("../../assets/audio/waray/L01 Kumusta ka.aac"),
        },
        {
          speaker: "Ana",
          text: "Maupay man.",
          translation: "I'm fine.",
          audioUrl: require("../../assets/audio/waray/L01 Maupay man.aac"),
        },
        {
          speaker: "Maria",
          text: "Taga diin ka?",
          translation: "Where are you from?",
          audioUrl: require("../../assets/audio/waray/L01 Taga diin ka.aac"),
        },
        {
          speaker: "Ana",
          text: "Taga Samar ako. Ikaw?",
          translation: "I am from Samar. And you?",
        },
        {
          speaker: "Maria",
          text: "Taga Samar liwat ako.",
          translation: "I am also from Samar.",
        },
      ],
      situation: "Asking about someone's place of origin. Answering where you are from. Using liwat to express \"also\" or \"too.\"",
    },
  ],
  languageNotes: [
    {
      title: "A. Greeting Someone",
      body: [
        "Greetings are used to acknowledge someone and begin a conversation. In Waray, some greetings depend on the time of day.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "Good morning!",
            right: "Maupay nga aga!",
          },
          {
            left: "Good afternoon!",
            right: "Maupay nga kulop!",
          },
          {
            left: "Good evening!",
            right: "Maupay nga gab-i!",
          },
        ],
      },
    },
    {
      title: "A. Greeting Someone",
      body: [
        "• When meeting someone in the morning: A: Maupay nga aga! B: Maupay nga aga! English: A: Good morning! B: Good morning!",
        "• When meeting someone in the evening: A: Maupay nga gab-i! B: Maupay nga gab-i!",
        "English:",
        "A: Good evening!",
        "B: Good evening!",
      ],
    },
    {
      title: "B. Asking How Someone Is",
      body: [
        "After greeting someone, you can ask how they are doing.",
        "Question:",
        "Kumusta ka?",
        "English Translation:",
        "How are you?",
        "Possible Response:",
        "Maupay man.",
        "English Translation:",
        "I'm fine.",
        "You may also express gratitude after receiving a response.",
        "A: Kumusta ka?",
        "B: Maupay man. Salamat.",
        "English:",
        "A: How are you?",
        "B: I'm fine. Thank you.",
      ],
    },
    {
      title: "C. Asking for Someone's Name",
      body: [
        "When meeting someone for the first time, it is common to ask for their name.",
        "Question:",
        "Ano an imo ngaran?",
        "English Translation:",
        "What is your name?",
        "Response:",
        "An akon ngaran hi Ana.",
        "English Translation:",
        "My name is Ana.",
        "Remember:",
        "• Ano = What",
        "• Imo = Your",
        "• Ngaran = Name",
        "• Akon = My",
      ],
    },
    {
      title: "D. Asking Where Someone Is From",
      body: [
        "You can also ask someone about their hometown or place of origin.",
        "Question:",
        "Taga diin ka?",
        "English Translation:",
        "Where are you from?",
        "Response:",
        "Taga Samar ako.",
        "English Translation:",
        "I am from Samar.",
        "You can replace Samar with the name of another place.",
      ],
      examples: [
        {
          text: "Taga Tacloban ako.",
          meaning: "I am from Tacloban.",
        },
        {
          text: "Taga Catbalogan ako.",
          meaning: "I am from Catbalogan.",
        },
        {
          text: "Taga Calbayog ako.",
          meaning: "I am from Calbayog.",
        },
      ],
    },
    {
      title: "E. Expressing Gratitude",
      body: [
        "When someone helps you or gives you something, you can express appreciation.",
      ],
      table: {
        leftHeading: "Situation",
        rightHeading: "Waray Expression · English",
        rows: [
          {
            left: "Saying thank you",
            right: "Salamat. · Thank you.",
          },
          {
            left: "Showing greater appreciation",
            right: "Damo nga salamat. · Thank you very much.",
          },
          {
            left: "Responding to thanks",
            right: "Waray sapayan. · You're welcome.",
          },
        ],
      },
    },
    {
      title: "E. Expressing Gratitude",
      body: [
        "A: Salamat!",
        "B: Waray sapayan.",
        "English:",
        "A: Thank you!",
        "B: You're welcome.",
      ],
    },
    {
      title: "A. Common Greetings",
      body: [
        "The following words and expressions will help you form basic greetings and introductions.",
      ],
    },
    {
      title: "C. Personal Pronouns",
      body: [
        "Personal pronouns are words used to refer to people. They are important when introducing yourself and talking about other individuals.",
        "Important Note:",
        "Waray distinguishes between kami and kita.",
        "Understanding this distinction will help learners use pronouns correctly in future lessons.",
      ],
    },
    {
      title: "A. Introducing Yourself",
      body: [
        "The following expressions will help you introduce yourself and ask simple questions.",
        "Pattern to Remember:",
        "To introduce your name:",
        "An akon ngaran hi + Name.",
        "Example:",
        "• English: My name is Maria.",
        "• Waray: An akon ngaran hi Maria.",
        "To introduce your place of origin:",
        "Taga + Place + ako.",
        "Example:",
        "• English: I am from Samar.",
        "• Waray: Taga Samar ako.",
      ],
    },
    {
      title: "C. Giving Simple Responses",
      body: [
        "Learning Tip:",
        "Pay attention to the words akon and imo.",
        "• Akon means \"my\" or \"mine.\"",
        "• Imo means \"your\" or \"yours.\"",
        "These words will appear frequently in conversations and introductions.",
      ],
    },
  ],
  inferredFields: [
    "usage",
    "example",
    "pronunciation",
    "pattern",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
